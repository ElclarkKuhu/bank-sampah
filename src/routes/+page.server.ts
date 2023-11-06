import type { Actions } from './$types';

import { redirect } from '@sveltejs/kit';
import { login, validate_token, get_user_by_token } from '$lib/auth';

/**
 * Check if the user is logged in.
 * If they are, redirect them to the home page.
 * If they aren't, show them the login page.
 */
export async function load({ cookies }) {
	const token = cookies.get('token');

	if (token) {
		const user_id = await validate_token(token);
		if (user_id) {
			throw redirect(302, '/home');
		} else {
			cookies.set('token', '', {
				expires: new Date(0),
				path: '/',
				httpOnly: true,
				sameSite: 'strict',
				secure: true
			});
		}
	}

	return {};
}

/**
 * Handle the login form.
 * If the user is logged in, redirect them to the home page.
 * If the user is not logged in, check if the login details are correct.
 * If they are, log the user in and redirect them to the home page.
 * If they aren't, show the login page with an error message.
 */
export const actions = {
	default: async ({ cookies, request }) => {
		const token = cookies.get('token');

		if (token) {
			console.log('token', token);
			const user = await get_user_by_token(token);

			if (user) {
				throw redirect(302, '/home');
			}
		}

		const data = await request.formData();

		const email = data.get('email') as string;
		const password = data.get('password') as string;

		const result = await login(email, password);
		if (result) {
			const session = result.session;

			cookies.set('token', session.token, {
				expires: new Date(session.expires),
				path: '/',
				httpOnly: true,
				sameSite: 'strict',
				secure: true
			});

			throw redirect(302, '/home');
		}

		return {
			status: 401,
			message: 'Invalid email or password'
		};
	}
} satisfies Actions;
