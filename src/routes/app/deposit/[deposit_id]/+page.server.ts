import { error } from '@sveltejs/kit';
import { get_deposit_request } from '$lib/waste.js';

export async function load({ params, locals }) {
	const deposit_id = Number(params.deposit_id);
	const deposit = await get_deposit_request(deposit_id);

	if (!deposit) throw error(404, 'Deposit not found');
	if (deposit.user_id !== locals.user_id) throw error(403, 'Forbidden');

	return deposit;
}
