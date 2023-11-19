import { redirect } from '@sveltejs/kit';
import { get_user_by_id } from '$lib/auth.js';
import { get_all_user_withdraw_requests } from '$lib/credits.js';
import { get_all_user_deposit_requests } from '$lib/waste.js';

export async function load({ locals }) {
	console.time('load');
	if (!locals.user_id) {
		throw redirect(302, '/login');
	}

	const user = await get_user_by_id(locals.user_id);
	if (!user) {
		throw redirect(302, '/login');
	}

	const deposit_requests = await get_all_user_deposit_requests(locals.user_id, 3, 0);
	const withdraw_requests = await get_all_user_withdraw_requests(locals.user_id, 3, 0);
	console.timeEnd('load');
	return {
		name: user.name,
		avatar: user.avatar,
		credits: user.credits,
		deposit_requests,
		withdraw_requests
	};
}
