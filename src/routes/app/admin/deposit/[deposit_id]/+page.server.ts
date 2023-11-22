import { error } from '@sveltejs/kit';
import { get_deposit_request } from '$lib/waste.js';

export async function load({ params }) {
	const deposit_id = Number(params.deposit_id);
	const deposit = await get_deposit_request(deposit_id, true);
	if (!deposit) throw error(404, 'Deposit not found');

	return deposit;
}
