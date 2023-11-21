import { get_user_by_id } from '$lib/auth.js';
import { redirect, error } from '@sveltejs/kit';

export const load = async ({ locals, url, cookies }) => {
	const user_id = locals.user_id;
	const user = await get_user_by_id(user_id);

	if (!user) throw redirect(302, '/login?referer=' + url.pathname);
	if (user.permission_id < 2) throw error(403, 'Forbidden');
	locals.user = user;

	return {};
};
