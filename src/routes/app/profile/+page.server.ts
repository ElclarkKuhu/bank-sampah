import { redirect } from '@sveltejs/kit';
import { get_user_by_id } from '$lib/auth.js';

export async function load({ locals, cookies }) {
	const user = await get_user_by_id(locals.user_id);
	if (!user) {
		cookies.delete('token');
		throw redirect(302, '/login');
	}

	return {
		name: user.name,
		email: user.email,
		avatar: user.avatar,
		permission_id: user.permission_id
	};
}
