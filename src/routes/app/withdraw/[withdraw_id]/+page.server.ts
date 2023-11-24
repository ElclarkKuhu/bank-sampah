import { error } from '@sveltejs/kit';
import { withdraw_status } from '$lib/lists/status';
import { get_withdraw_request } from '$lib/withdraw';
import { get_all_waste_banks } from '$lib/deposit.js';

type Result = {
	id: number;
	status: {
		name: string;
		about: string;
	};
	provider: string;
	date: string;
	amount: number;
	fee: number;
	show_qr: boolean;
	location: Location | undefined;
};

type Location = {
	name: string;
	address: string;
	direction_url: string;
};

export async function load({ params, locals }) {
	const withdraw_id = Number(params.withdraw_id);
	const withdraw = await get_withdraw_request(withdraw_id);

	if (!withdraw) throw error(404, 'Withdraw request not found');
	if (withdraw.user_id !== locals.user_id) throw error(403, 'Forbidden');

	const result: Result = {
		id: withdraw.id,
		status: withdraw_status[withdraw.provider_id][withdraw.status_id - 1],
		provider: withdraw.provider_name,
		date: withdraw.created_at,
		amount: withdraw.amount,
		fee: withdraw.fee,
		show_qr: withdraw.provider_id === 1 && withdraw.status_id === 1,
		location: undefined
	};

	if (withdraw.provider_id === 1 && withdraw.status_id === 1) {
		const loactions = await get_all_waste_banks();
		const location = loactions[0];

		if (location) {
			result.location = {
				name: location.name,
				address: location.address,
				direction_url: `https://www.google.com/maps/dir//${encodeURIComponent(location.place_id)}/`
			};
		}
	}

	return result;
}
