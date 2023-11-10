import type { Actions } from './$types';
import { redirect, fail } from '@sveltejs/kit';

import { register } from '$lib/auth';
import * as validate from '$lib/validation';

export const actions = {
	default: async ({ cookies, request }) => {
		const data = await request.formData();

		const email = data.get('email') as string;
		const name = data.get('name') as string;
		const password = data.get('password') as string;

		try {
			validate.email(email);
			validate.name(name);
			validate.password(password);
		} catch (error: any) {
			return fail(400, { error });
		}

		try {
			const result = await register(email, name, password);
			if (result) {
				const session = result.session;
				const user = result.user;

				cookies.set('token', session.token, {
					expires: new Date(session.expires),
					path: '/',
					httpOnly: true,
					sameSite: 'lax',
					secure: true
				});

				cookies.set('user_id', user.id.toString(), {
					expires: new Date(session.expires),
					path: '/',
					httpOnly: false,
					sameSite: 'lax',
					secure: true
				});

				throw redirect(302, '/home');
			}
		} catch (error: any) {
			return fail(400, { error: error.message });
		}

		return fail(500, { error: 'Gagal membuat akun' });
	}
} satisfies Actions;
