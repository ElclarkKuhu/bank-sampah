import type { Actions } from './$types';

import { redirect, fail } from '@sveltejs/kit';
import { login, SESSION_EXPIRY } from '$lib/auth';

export const load = async ({ cookies }) => {
	const token = cookies.get('token');
	if (token) throw redirect(302, '/app');

	return {};
};

/**
 * Handle the login form.
 * If the user is logged in, redirect them to the home page.
 * If the user is not logged in, check if the login details are correct.
 * If they are, log the user in and redirect them to the home page.
 * If they aren't, show the login page with an error message.
 */
export const actions = {
	default: async ({ cookies, request, url }) => {
		const data = await request.formData();

		const email = data.get('email') as string;
		const password = data.get('password') as string;

		const result = await login(email, password);
		if (result) {
			const session = result.session;
			const session_created_at = new Date(session.created_at).getTime();

			cookies.set('token', session.token, {
				expires: new Date(session_created_at + SESSION_EXPIRY),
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

		return fail(400, { error: 'Email atau password salah' });
	}
} satisfies Actions;
