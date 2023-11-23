import { get_all_withdraw_providers, update_withdraw_providers_fee } from '$lib/withdraw';

export async function load() {
	const withdraw_providers = await get_all_withdraw_providers();

	return {
		withdraw_providers
	};
}

export const actions = {
	default: async ({ request }) => {
		const body = await request.formData();

		const providers = [];
		const values = Array.from(body.entries());
		for (const [id_str, fee_str] of values) {
			if (fee_str !== '') {
				const id = Number(id_str);
				const fee = Number(fee_str);

				providers.push({ id, fee });
			}
		}

		await update_withdraw_providers_fee(providers);
	}
};
