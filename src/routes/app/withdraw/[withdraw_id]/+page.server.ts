import { error } from '@sveltejs/kit';
import { withdraw_status } from '$lib/lists/statuses';
import { get_withdraw_request } from '$lib/credits';

export async function load({ params, locals }) {
	const withdraw_id = Number(params.withdraw_id);
	const withdraw = await get_withdraw_request(withdraw_id);

	if (!withdraw) throw error(404, 'Withdraw request not found');
	if (withdraw.user_id !== locals.user_id) throw error(403, 'Forbidden');

	return {
		id: withdraw.id,
		status: withdraw_status[withdraw.provider_id][withdraw.status_id - 1],
		provider: withdraw.provider_name,
		date: withdraw.created_at,
		amount: withdraw.amount,
		fee: withdraw.fee,
		show_qr: withdraw.provider_id === 1 && withdraw.status_id === 1
	};
}
