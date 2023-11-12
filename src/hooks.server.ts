import { validate_token } from '$lib/auth';

import type { Handle } from '@sveltejs/kit';

const guest_only = ['/login', '/register', '/forgot'];
const protected_path = '/app/';

export const handle: Handle = async ({ event, resolve }) => {
	if (event.url.pathname === '/app' || event.url.pathname.startsWith(protected_path)) {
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

	if (guest_only.includes(event.url.pathname)) {
		const token = event.cookies.get('token');

		if (token) {
			const session = await validate_token(token);
			if (session) {
				return new Response(undefined, {
					status: 302,
					headers: {
						location: '/app/'
					}
				});
			}
		}
	}

	const response = await resolve(event);
	return response;
};
