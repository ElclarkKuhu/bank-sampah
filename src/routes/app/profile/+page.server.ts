import { redirect } from '@sveltejs/kit';
import { get_user_by_id } from '$lib/auth';

export async function load({ locals, cookies }) {
	const user = await get_user_by_id(locals.user_id);
	if (!user) {
		cookies.delete('token', { path: '/' });
		throw redirect(302, '/login');
	}

	return {
		name: user.name,
		email: user.email,
		avatar: user.avatar,
		joined_at: user.created_at,
		is_admin: user.permission_id > 1
	};
}
