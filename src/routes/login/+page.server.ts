import type { Actions } from './$types';

import { client } from '$lib/data';
import { generate_session } from '$lib/auth';
import { redirect, fail } from '@sveltejs/kit';

export const load = async ({ cookies }) => {
	const token = cookies.get('token');
	if (token) throw redirect(302, '/app');

	return {};
};

export const actions = {
	default: async ({ cookies, request, url }) => {
		const data = await request.formData();

		const email = data.get('email') as string;
		const password = data.get('password') as string;

		const result = await client.execute({
			sql: 'SELECT * FROM users WHERE email = ? AND password = ?',
			args: [email, password]
		});

		if (result.rows.length === 0) return fail(400, { error: 'Email atau password salah' });

		const user_id = result.rows[0].id as number;
		const session = await generate_session(user_id);

		if (!session) return fail(500, { error: 'Gagal membuat sesi' });

		cookies.set('token', session.token, {
			expires: new Date(session.expiry),
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: true
		});

		const referer = url.searchParams.get('referer');
		if (referer) {
			// Hopefully this is safe enough?
			const sterile_referer = referer.replace('https://', '').replace('http://', '');
			throw redirect(302, sterile_referer);
		}

		throw redirect(302, '/app');
	}
} satisfies Actions;
