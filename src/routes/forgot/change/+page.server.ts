import type { Actions } from './$types';

import { client } from '$lib/data';
import { generate_session } from '$lib/auth';
import { redirect, fail } from '@sveltejs/kit';
import { password as validate } from '$lib/validation';
import { MAIL_CLIENT_SECRET, MAIL_CLIENT_ID } from '$env/static/private';

namespace Reset {
	export interface Session {
		id: number;
		user_id: number;
		token: string;
		expiry: string;
	}
}

export const load = async ({ cookies }) => {
	const token = cookies.get('token');
	if (token) throw redirect(302, '/app');

	return {};
};

export const actions = {
	default: async ({ request, cookies, url }) => {
		const body = await request.formData();
		const token = url.searchParams.get('token');

		const password = body.get('password')?.toString();
		const confirm = body.get('confirm')?.toString();

		if (!token) return fail(500, { error: 'No token found' });
		if (!password) return fail(400, { error: 'No password provided' });
		if (!confirm) return fail(400, { error: 'No confirmation provided' });
		if (password !== confirm) return fail(400, { error: 'Passwords do not match' });

		try {
			validate(password);
		} catch (error) {
			return fail(400, { error });
		}

		const check_result = await client.execute({
			sql: 'SELECT * FROM reset_password_tokens WHERE token = ?',
			args: [token]
		});

		if (check_result.rows.length === 0) {
			return fail(400, { error: 'Invalid token' });
		}

		const reset_session = check_result.rows[0] as unknown as Reset.Session;

		if (Date.now() > new Date(reset_session.expiry).getTime()) {
			await invalidate_reset_token(reset_session.id);
			return fail(400, { error: 'Token expired' });
		}

		const update_result = await client.execute({
			sql: 'UPDATE users SET password = ?, updated_at = ? WHERE id = ?',
			args: [password, new Date().toISOString(), reset_session.user_id]
		});

		if (!update_result.rowsAffected) {
			return fail(500, { error: 'Could not update password' });
		}

		await invalidate_reset_token(reset_session.id);

		const new_session = await generate_session(reset_session.user_id);
		if (!new_session) return fail(500, { error: 'Could not generate new session' });

		cookies.set('token', new_session.token, {
			expires: new Date(new_session.expiry),
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: true
		});

		const email_result = await client.execute({
			sql: 'SELECT users.email FROM users WHERE id = ?',
			args: [reset_session.user_id]
		});

		if (!email_result.rows.length) {
			return fail(500, { error: 'Could not find user' });
		}

		const email = email_result.rows[0].email;
		if (!email) {
			return fail(500, { error: 'Could not find user email' });
		}

		const response = await fetch('https://mail.elclark.my.id/api/password-changed', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'X-Client-Id': MAIL_CLIENT_ID,
				'X-Client-Secret': MAIL_CLIENT_SECRET
			},
			body: JSON.stringify({ email })
		});

		if (!response.ok) {
			console.log(await response.text());
		}

		throw redirect(302, '/app/');
	}
} satisfies Actions;

function invalidate_reset_token(id: number) {
	return client.execute({
		sql: 'DELETE FROM reset_password_tokens WHERE id = ?',
		args: [id]
	});
}
