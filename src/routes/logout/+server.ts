import { invalidate_token } from '$lib/auth';

export async function GET({ cookies }) {
	const token = cookies.get('token');

	if (token) {
		invalidate_token(token);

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
