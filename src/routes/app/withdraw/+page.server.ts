import { redirect, fail } from '@sveltejs/kit';
import { get_user_by_id } from '$lib/auth';
import {
	create_withdraw_request,
	get_all_withdraw_providers,
	get_user_bank_account,
	get_withdraw_provider
} from '$lib/withdraw';
import type { Actions } from '@sveltejs/kit';

export async function load({ setHeaders }) {
	const types = await get_all_withdraw_providers();

	setHeaders({
		'Cache-Control': 'public, max-age=3600'
	});

	return {
		types
	};
}

export const actions = {
	default: async ({ locals, request }) => {
		const user_id = locals.user_id;
		if (!user_id) return fail(401, { error: 'Unauthorized' });

		const body = await request.formData();
		const withdraw_provider_id = Number(body.get('provider'));
		const credit_amount = Number(body.get('credit'));

		if (!withdraw_provider_id || !credit_amount) {
			return fail(400, { error: 'Mohon isi semua kolom' });
		}

		const withdraw_provider = await get_withdraw_provider(withdraw_provider_id);
		if (!withdraw_provider) {
			return fail(400, { error: 'Bad Request' });
		}

		if (withdraw_provider.minimum > credit_amount) {
			return fail(400, { error: `Minimal penarikan adalah ${withdraw_provider.minimum}` });
		}

		const user = await get_user_by_id(user_id);
		if (!user) {
			return fail(401, { error: 'Unauthorized' });
		}

		if (user.credits < credit_amount + withdraw_provider.fee) {
			return fail(400, { error: 'Saldo anda tidak cukup' });
		}

		let bank_account = undefined;

		if (withdraw_provider.require_bank_account) {
			bank_account = await get_user_bank_account(user_id);
			if (!bank_account) {
				throw redirect(302, `/app/profile/bank-account`);
			}
		}

		const withdraw_request_id = await create_withdraw_request(
			user_id,
			withdraw_provider_id,
			credit_amount,
			withdraw_provider.fee
		);

		throw redirect(302, `/app/withdraw/${withdraw_request_id}`);
	}
} satisfies Actions;
