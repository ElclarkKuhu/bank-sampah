import { error } from '@sveltejs/kit';
import { get_withdraw_request } from '$lib/withdraw';

export async function load({ params }) {
	const withdraw_id = Number(params.withdraw_id);
	const withdraw = await get_withdraw_request(withdraw_id, true, true);
	if (!withdraw) throw error(404, 'withdraw not found');

	return withdraw;
}
