import { error } from '@sveltejs/kit';
import { deposit_status } from '$lib/lists/status';
import { get_deposit_request } from '$lib/deposit';

type Result = {
	id: number;
	status: {
		name: string;
		about: string;
	};
	date: string;
	waste: {
		name: string;
		weight: number;
		price: number;
	};
	show_qr: boolean;
	location: Location | undefined;
};

type Location = {
	name: string;
	address: string;
	direction_url: string;
};

export async function load({ params, locals }) {
	const deposit_id = Number(params.deposit_id);
	const deposit = await get_deposit_request(deposit_id);

	if (!deposit) throw error(404, 'Deposit not found');
	if (deposit.user_id !== locals.user_id) throw error(403, 'Forbidden');

	const result: Result = {
		id: deposit.id,
		status: {
			name: deposit.status_name,
			about: deposit_status[deposit.status_id - 1]
		},
		date: deposit.created_at,
		waste: {
			name: deposit.waste_type_name,
			weight: deposit.weight,
			price: deposit.price
		},
		show_qr: deposit.status_id === 1,
		location: undefined
	};

	if (deposit.status_id === 1) {
		result.location = {
			name: deposit.waste_bank_name,
			address: deposit.waste_bank_address,
			direction_url: `https://www.google.com/maps/dir//${encodeURIComponent(
				deposit.waste_bank_place_id
			)}/`
		};
	}

	return result;
}
