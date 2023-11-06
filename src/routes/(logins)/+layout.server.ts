import { redirect } from '@sveltejs/kit';
import { validate_token } from '$lib/auth';

/**
 * Check if the user is logged in.
 * If they are, redirect them to the home page.
 * If they aren't, show them the login page.
 */
export async function load({ cookies }) {
	const token = cookies.get('token');

	if (token) {
		const session = await validate_token(token);
		if (session) {
			throw redirect(302, '/home');
		} else {
			cookies.set('token', '', {
				expires: new Date(0),
				path: '/',
				httpOnly: true,
				sameSite: 'strict',
				secure: true
			});

			cookies.set('user_id', '', {
				expires: new Date(0),
				path: '/',
				httpOnly: false,
				sameSite: 'strict',
				secure: true
			});
		}
	}

	return {};
}
