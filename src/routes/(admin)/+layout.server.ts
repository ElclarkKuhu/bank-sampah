import { redirect, error } from '@sveltejs/kit';
import { validate_token } from '$lib/auth';

/**
 */
export async function load({ cookies }) {
	function clear_cookies() {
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

	const token = cookies.get('token');
	if (!token) {
		clear_cookies();
		throw redirect(302, '/login');
	}

	const session = await validate_token(token);
	if (!session) {
		clear_cookies();
		throw redirect(302, '/login');
	}

	if (session.permission < 2) {
		throw error(403, 'Forbidden');
	}

	cookies.set('user_id', session.user_id.toString(), {
		expires: new Date(0),
		path: '/',
		httpOnly: false,
		sameSite: 'strict',
		secure: true
	});

	return {};
}
