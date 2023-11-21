import { count_users } from '$lib/auth';
import { get_withdraw_requests_count } from '$lib/credits';
import { get_deposit_requests_count } from '$lib/waste';

export async function load() {
	const user_count = await count_users();
	const deposit_count = await get_deposit_requests_count();
	const withdraw_count = await get_withdraw_requests_count();

	return {
		user_count,
		deposit_count,
		withdraw_count
	};
}
