import { get_withdraw_request } from '$lib/credits.js';
import { get_all_waste_banks } from '$lib/waste.js';
import { error } from '@sveltejs/kit';

export async function load({ params, locals }) {
	const withdraw_id = Number(params.withdraw_id);
	const withdraw = await get_withdraw_request(withdraw_id);

	if (!withdraw) throw error(404, 'Withdraw request not found');
	if (withdraw.user_id !== locals.user_id) throw error(403, 'Forbidden');

	return withdraw;
}
