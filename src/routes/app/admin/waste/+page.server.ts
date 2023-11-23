import { get_all_waste_types, update_waste_types_price } from '$lib/deposit.js';

export async function load() {
	const waste_types = await get_all_waste_types();

	return {
		waste_types
	};
}

export const actions = {
	new: async ({}) => {
		// TODO: create new waste type
	},
	update: async ({ request }) => {
		const body = await request.formData();

		const waste = [];
		const values = Array.from(body.entries());
		for (const [id_str, price_str] of values) {
			if (price_str !== '') {
				const id = Number(id_str);
				const price = Number(price_str);

				waste.push({ id, price });
			}
		}

		await update_waste_types_price(waste);
	}
};
