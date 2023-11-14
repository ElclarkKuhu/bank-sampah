import { validate_token } from '$lib/auth';

import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	if (event.url.pathname.startsWith('/app')) {
		const token = event.cookies.get('token');

		if (!token) {
			const referer = event.url.pathname;
			return new Response(undefined, {
				status: 302,
				headers: {
					location: `/login?referer=${referer}`
				}
			});
		}

		const session = await validate_token(token);
		if (!session) {
			const referer = event.url.pathname;
			return new Response(undefined, {
				status: 302,
				headers: {
					location: `/login?referer=${referer}`
				}
			});
		}

		event.locals.user_id = session.user_id;
	}

	const response = await resolve(event);
	return response;
};
