import { redirect, fail } from '@sveltejs/kit';
import {
	create_user_bank_account,
	get_user_bank_account,
	update_user_bank_account
} from '$lib/credits.js';

import { banks } from '$lib/lists/bank';
import type { Actions } from '@sveltejs/kit';

export async function load({ locals }) {
	const current_bank_account = await get_user_bank_account(locals.user_id);
	if (current_bank_account) {
		return {
			banks,
			action: '?/update',
			bank_code: current_bank_account.bank_code,
			account_name: current_bank_account.account_name,
			censored_account_number: censor(current_bank_account.account_number)
		};
	}

	return {
		banks,
		action: '?/new'
	};
}

export const actions = {
	new: async ({ locals, request }) => {
		const user_id = locals.user_id;
		if (!user_id) return fail(401, { error: 'Unauthorized' });

		const body = await request.formData();
		const bank_code = body.get('bank') as string;
		const account_name = body.get('name') as string;
		const account_number = body.get('account') as string;

		if (!bank_code || !account_name || !account_number) {
			return fail(400, { error: 'Mohon isi semua kolom' });
		}

		const is_numeric = new RegExp('^[0-9]+$');
		if (!is_numeric.test(account_number)) {
			return fail(400, { error: 'Nomor rekening harus berupa angka' });
		}

		if (account_number.length < 8) {
			return fail(400, { error: 'Nomor rekening minimal 8 digit' });
		}

		const bank = banks.find((bank) => bank.code === bank_code);
		if (!bank) {
			return fail(400, { error: 'Bad Request' });
		}

		const bank_account_id = await create_user_bank_account(
			user_id,
			bank.name,
			bank.code,
			account_name,
			account_number
		);

		if (!bank_account_id) {
			return fail(500, { error: 'Internal Server Error' });
		}

		throw redirect(302, '/app/withdraw');
	},
	update: async ({ locals, request }) => {
		const user_id = locals.user_id;
		if (!user_id) return fail(401, { error: 'Unauthorized' });

		const body = await request.formData();
		const bank_code = body.get('bank') as string;
		const account_name = body.get('name') as string;
		const account_number = body.get('account') as string;

		if (!bank_code || !account_name) {
			return fail(400, { error: 'Mohon isi semua kolom' });
		}

		if (account_number) {
			const is_numeric = new RegExp('^[0-9]+$');
			if (!is_numeric.test(account_number)) {
				return fail(400, { error: 'Nomor rekening harus berupa angka' });
			}
		}

		const bank = banks.find((bank) => bank.code === bank_code);
		if (!bank) {
			return fail(400, { error: 'Bad Request' });
		}

		const is_updated = await update_user_bank_account(
			user_id,
			bank.name,
			bank.code,
			account_name,
			account_number
		);

		if (!is_updated) {
			return fail(500, { error: 'Internal Server Error' });
		}
	}
} satisfies Actions;

function censor(string: string) {
	if (string.length < 8) {
		return string;
	}

	return '*'.repeat(string.length - 4) + string.slice(-4);
}
