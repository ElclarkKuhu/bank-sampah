import type { Actions } from './$types';

import { client } from '$lib/data';
import { generate_session } from '$lib/auth';
import { redirect, fail } from '@sveltejs/kit';

import * as validate from '$lib/validation';

export const load = async ({ cookies }) => {
	const token = cookies.get('token');
	if (token) throw redirect(302, '/app');

	return {};
};

export const actions = {
	default: async ({ cookies, request }) => {
		const data = await request.formData();

		const email = data.get('email') as string;
		const name = data.get('name') as string;
		const password = data.get('password') as string;
		const confirm_password = data.get('confirm_password') as string;

		if (password !== confirm_password) {
			return fail(400, { error: 'Password tidak sama' });
		}

		try {
			validate.email(email);
			validate.name(name);
			validate.password(password);
		} catch (error: any) {
			return fail(400, { error });
		}

		try {
			const now = new Date().toISOString();

			const result = await client.execute({
				sql: 'INSERT INTO users (email, name, password, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
				args: [email, name, password, now, now]
			});

			const id = result.lastInsertRowid as number | undefined;
			if (!id) return fail(500, { error: 'Gagal membuat akun' });

			const session = await generate_session(id);
			if (!session) return fail(500, { error: 'Gagal membuat sesi' });

			cookies.set('token', session.token, {
				expires: new Date(session.expiry),
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: true
			});

			throw redirect(302, '/app');
		} catch (error: any) {
			if (error.code === 'SQLITE_CONSTRAINT') {
				return fail(400, { error: 'Email telah terdaftar' });
			} else {
				throw error;
			}
		}
	}
} satisfies Actions;
