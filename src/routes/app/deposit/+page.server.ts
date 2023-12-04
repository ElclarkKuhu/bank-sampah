import { redirect, fail } from '@sveltejs/kit';
import {
	create_deposit_request,
	get_all_waste_banks,
	get_all_waste_types,
	get_waste_type
} from '$lib/deposit';

import { DEPOSIT_LIMIT } from '$env/static/private';
const max_weight = Number(DEPOSIT_LIMIT) || Infinity;

export async function load({ setHeaders }) {
	const types = await get_all_waste_types();
	const banks = await get_all_waste_banks();

	setHeaders({
		'Cache-Control': 'public, max-age=3600'
	});

	return {
		types,
		banks,
		max_weight
	};
}

import type { Actions } from '@sveltejs/kit';
export const actions = {
	default: async ({ locals, request }) => {
		const user_id = locals.user_id;
		if (!user_id) return fail(401, { error: 'Unauthorized' });

		const body = await request.formData();
		const waste_type_id = Number(body.get('type'));
		const waste_bank_id = Number(body.get('bank'));
		const weight = Number(body.get('weight'));

		if (!waste_type_id || !waste_bank_id || !weight) {
			return fail(400, { error: 'Mohon isi semua kolom' });
		}

		if (weight > max_weight || weight < 0) {
			return fail(400, { error: `Berat harus diantara 0 dan ${max_weight} Kg` });
		}

		const waste_type = await get_waste_type(waste_type_id);
		if (!waste_type) {
			return fail(400, { error: 'Bad Request' });
		}

		const deposit_request_id = await create_deposit_request(
			user_id,
			waste_type_id,
			waste_bank_id,
			weight,
			waste_type.price
		);

		throw redirect(302, `/app/deposit/${deposit_request_id}`);
	}
} satisfies Actions;
