import { validate_token } from '$lib/auth';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get('token');

	if (token) {
		const session = await validate_token(token);
		if (session) {
			event.locals.user_id = session.user_id;
		}
	}

	const response = await resolve(event);
	return response;
};
