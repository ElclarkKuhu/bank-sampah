import { get_withdraw_request } from '$lib/credits.js';
import { get_all_waste_banks } from '$lib/waste.js';
import { error } from '@sveltejs/kit';

export async function load({ params, locals }) {
	const withdraw_id = Number(params.withdraw_id);
	const withdraw = await get_withdraw_request(withdraw_id);

	if (!withdraw) throw error(404, 'Withdraw request not found');
	if (withdraw.user_id !== locals.user_id) throw error(403, 'Forbidden');

	if (withdraw.provider_id === 1) {
		if (withdraw.status_id === 2) withdraw.status_name = 'Diterima';

		return {
			withdraw,
			locations: await get_all_waste_banks()
		};
	}

	return {
		withdraw
	};
}
