import type { Actions } from './$types';

import { client } from '$lib/data';
import { SESSION_EXPIRY, generate_session, generate_token } from '$lib/auth';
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
	default: async ({ request, cookies, url, getClientAddress }) => {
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

		const transaction = await client.transaction();

		try {
			const reset_session_result = await transaction.execute({
				sql: 'SELECT * FROM reset_password_tokens WHERE token = ?',
				args: [token]
			});

			if (reset_session_result.rows.length === 0) {
				throw new Error('Invalid token');
			}

			const reset_session = reset_session_result.rows[0] as unknown as Reset.Session;

			if (Date.now() > new Date(reset_session.expiry).getTime()) {
				await transaction.execute({
					sql: 'DELETE FROM reset_password_tokens WHERE id = ?',
					args: [reset_session.id]
				});

				throw new Error('Token expired');
			}

			if (Date.now() > new Date(reset_session.expiry).getTime()) {
				await client.execute({
					sql: 'DELETE FROM reset_password_tokens WHERE id = ?',
					args: [reset_session.id]
				});

				throw new Error('Token expired');
			}

			const update_result = await transaction.execute({
				sql: 'UPDATE users SET password = ?, updated_at = ? WHERE id = ?',
				args: [password, new Date().toISOString(), reset_session.user_id]
			});

			if (!update_result.rowsAffected) {
				throw new Error('Could not update password');
			}

			const delete_result = await transaction.execute({
				sql: 'DELETE FROM reset_password_tokens WHERE id = ?',
				args: [reset_session.id]
			});

			if (!delete_result.rowsAffected) {
				throw new Error('Could not delete token');
			}

			const new_token = generate_token(reset_session.user_id);
			const new_expiry = new Date(Date.now() + SESSION_EXPIRY);

			const new_session_result = await transaction.execute({
				sql: 'INSERT INTO sessions (user_id, token, expiry) VALUES (?, ?, ?)',
				args: [reset_session.user_id, new_token, new_expiry.toISOString()]
			});

			if (!new_session_result.lastInsertRowid) {
				throw new Error('Could not generate new session');
			}

			cookies.set('token', new_token, {
				expires: new Date(new_expiry),
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: true
			});

			const email_result = await transaction.execute({
				sql: 'SELECT users.email FROM users WHERE id = ?',
				args: [reset_session.user_id]
			});

			if (!email_result.rows.length) {
				throw new Error('Could not find user');
			}

			const email = email_result.rows[0].email;

			if (!email) {
				throw new Error('Could not find user email');
			}

			const ip = request.headers.get('x-forwarded-for') || getClientAddress();
			const response = await fetch('https://mail.elclark.my.id/api/password-changed', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'X-Client-Id': MAIL_CLIENT_ID,
					'X-Client-Secret': MAIL_CLIENT_SECRET
				},
				body: JSON.stringify({ email, ip })
			});

			if (!response.ok) {
				throw new Error('Internal server error'); // Fail to send email
			}

			await transaction.commit();
		} catch (error) {
			await transaction.rollback();
			return fail(500, { error });
		} finally {
			transaction.close();
			throw redirect(302, '/app/');
		}
	}
} satisfies Actions;
