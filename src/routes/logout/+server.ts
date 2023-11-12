import { logout } from '$lib/auth.js';

export async function GET({ cookies }) {
	const token = cookies.get('token');

	if (token) {
		logout(token);

		cookies.set('token', '', {
			expires: new Date(0),
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: true
		});
	}

	return new Response(null, {
		status: 302,
		headers: {
			location: '/login'
		}
	});
}
