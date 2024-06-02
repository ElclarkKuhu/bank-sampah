import { redirect } from '@sveltejs/kit';

export const load = async ({ locals, url, cookies }) => {
	const user_id = locals.user_id;
	if (!user_id) {
		cookies.delete('token', { path: '/' });

		const current_path = url.pathname;
		throw redirect(302, '/login?referer=' + current_path);
	}

	return {};
};
