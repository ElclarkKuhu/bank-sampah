import { client } from './data';

export async function get_user_bank_account(id: number) {
	const result = await client.execute({
		sql: 'SELECT * FROM user_bank_accounts WHERE user_id = ?',
		args: [id]
	});

	if (result.rows) {
		if (result.rows.length !== 0) {
			return {
				id: result.rows[0].id as number,
				user_id: result.rows[0].user_id as number,
				bank_name: result.rows[0].bank_name as string,
				bank_code: result.rows[0].bank_code as string,
				account_name: result.rows[0].bank_account_name as string,
				account_number: result.rows[0].bank_account_number as string,
				created_at: result.rows[0].created_at as string
			};
		}
	}

	return undefined;
}

type WithdrawProvider = {
	id: number;
	fee: number;
	name: string;
	minimum: number;
	require_bank_account: boolean;
};

const withdraw_provider_cache = new Map<number, WithdrawProvider>();

/**
 * Get withdraw provider information
 */
export async function get_withdraw_provider(id: number) {
	if (withdraw_provider_cache.has(id)) {
		return withdraw_provider_cache.get(id);
	}

	const providers = await get_all_withdraw_providers();
	return providers.find((provider) => provider.id == id);
}

/**
 * Get all withdraw providers information
 */
export async function get_all_withdraw_providers() {
	async function get_from_database() {
		const result = await client.execute('SELECT * FROM withdraw_provider');
		const providers = [];

		for (const row of result.rows) {
			const provider = {
				id: row.id as number,
				fee: row.fee as number,
				name: row.name as string,
				minimum: row.minimum as number,
				require_bank_account: (row.require_bank_account as number) == 1
			};

			withdraw_provider_cache.set(provider.id, provider);
			providers.push(provider);
		}

		return providers;
	}

	if (withdraw_provider_cache.size > 0) {
		// queue a database update
		get_from_database();

		// return cached data
		return Array.from(withdraw_provider_cache.values());
	}

	return await get_from_database();
}
