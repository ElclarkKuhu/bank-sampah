import type { Actions } from './$types';

import { client } from '$lib/data';
import { generate_session, invalidate_token, validate_token } from '$lib/auth';
import { redirect, fail } from '@sveltejs/kit';
import { password as validate } from '$lib/validation';

export const load = async ({ url }) => {
	const token = url.searchParams.get('token');

	if (!token) throw redirect(302, '/login');
	if (!token.startsWith('re.')) throw redirect(302, '/login');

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

		const session = await validate_token(token);
		if (!session) return fail(400, { error: 'Token is invalid or expired' });

		const result = await client.execute({
			sql: 'UPDATE users SET password = ?, updated_at = ? WHERE id = ?',
			args: [password, new Date().toISOString(), session.user_id]
		});

		if (!result.rowsAffected) return fail(500, { error: 'Could not update password' });

		await invalidate_token(token);

		const new_session = await generate_session(session.user_id);
		if (!new_session) return fail(500, { error: 'Could not generate new session' });

		cookies.set('token', new_session.token, {
			expires: new Date(new_session.expiry),
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: true
		});

		// TODO: Email user to notify them of password change

		throw redirect(302, '/app/');
	}
} satisfies Actions;
