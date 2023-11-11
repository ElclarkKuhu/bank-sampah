import { get_user_by_id } from '$lib/auth.js';
import { redirect } from '@sveltejs/kit';

export async function load({ locals }) {
	if (!locals.user_id) {
		throw redirect(302, '/login');
	}

	const user = await get_user_by_id(Number(locals.user_id));
	if (!user) {
		throw redirect(302, '/login');
	}

	return {
		name: user.name,
		avatar: user.avatar,
		credits: user.credits
	};
}
