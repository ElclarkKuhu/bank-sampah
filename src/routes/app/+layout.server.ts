import { redirect } from '@sveltejs/kit';

export const load = async ({ locals, url }) => {
	const user_id = locals.user_id;
	if (!user_id) {
		const current_path = url.pathname;
		throw redirect(302, '/login?referer=' + current_path);
	}

	return {};
};
