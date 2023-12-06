import type { Actions } from './$types';

import { client } from '$lib/data';
import { generate_token } from '$lib/auth';
import { redirect, fail } from '@sveltejs/kit';
import { email as validate } from '$lib/validation';
import { ELCLARK_MAIL_CLIENT_SECRET, ELCLARK_MAIL_CLIENT_ID } from '$env/static/private';

export const load = async ({ cookies }) => {
	const token = cookies.get('token');
	if (token) throw redirect(302, '/app');

	return {};
};

export const actions = {
	default: async ({ request, url }) => {
		const body = await request.formData();
		const email = body.get('email')?.toString();

		if (!email) return fail(400, { error: 'No email provided' });

		try {
			validate(email);
		} catch (error) {
			return fail(400, { error });
		}

		const check_result = await client.execute({
			sql: 'SELECT * FROM users WHERE email = ?',
			args: [email]
		});

		if (check_result.rows.length === 0)
			return fail(400, { error: 'No user found with that email' });

		const token = generate_token('re');
		const expiry = new Date(Date.now() + 1800000); // 30 minutes

		const result = await client.execute({
			sql: 'INSERT INTO sessions (user_id, token, expiry) VALUES (?, ?, ?)',
			args: [check_result.rows[0].id, token, expiry.toISOString()]
		});

		if (!result.lastInsertRowid) return fail(500, { error: 'Could not generate token' });

		const email_result = await fetch('https://mail.elclark.my.id/api/forgot-password', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'X-Client-Id': ELCLARK_MAIL_CLIENT_ID,
				'X-Client-Secret': ELCLARK_MAIL_CLIENT_SECRET
			},
			body: JSON.stringify({
				email,
				url: `${url.origin}/forgot/change?token=${token}`
			})
		});

		if (!email_result.ok) return fail(500, { error: 'Could not send email' });

		throw redirect(302, '/forgot/check-email');
	}
} satisfies Actions;
