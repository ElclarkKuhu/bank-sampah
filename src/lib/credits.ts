import { client } from './data';
import { USER_CACHE } from './auth';

/**
 * Get user bank account information
 */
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
				account_name: result.rows[0].account_name as string,
				account_number: result.rows[0].account_number as string,
				created_at: result.rows[0].created_at as string
			};
		}
	}

	return undefined;
}

/**
 * Create user bank account
 */
export async function create_user_bank_account(
	user_id: number,
	bank_name: string,
	bank_code: string,
	account_name: string,
	account_number: string
) {
	const result = await client.execute({
		sql: 'INSERT INTO user_bank_accounts (user_id, bank_name, bank_code, account_name, account_number) VALUES (?, ?, ?, ?, ?)',
		args: [user_id, bank_name, bank_code, account_name, account_number]
	});

	return result.lastInsertRowid as number | undefined;
}

/**
 * Update user bank account
 */
export async function update_user_bank_account(
	user_id: number,
	bank_name: string,
	bank_code: string,
	account_name: string,
	account_number?: string
) {
	const args = [bank_name, bank_code, account_name];
	let sql = 'UPDATE user_bank_accounts SET bank_name = ?, bank_code = ?, account_name = ?';

	if (account_number) {
		sql += ', bank_account_number = ?';
		args.push(account_number);
	}

	sql += ' WHERE user_id = ?';
	args.push(user_id.toString());

	console.log(sql, args);
	const result = await client.execute({ sql, args });
	console.log(result);
	return result.rowsAffected > 0;
}

type WithdrawProvider = {
	id: number;
	fee: number;
	name: string;
	minimum: number;
	require_bank_account: boolean;
};

/**
 * Create a withdraw request
 */
export async function create_withdraw_request(
	user_id: number,
	provider_id: number,
	amount: number,
	fee: number
) {
	const transaction = await client.transaction();

	try {
		const result = await transaction.execute({
			sql: 'INSERT INTO withdraw_requests (user_id, provider_id, amount, fee) VALUES (?, ?, ?, ?)',
			args: [user_id, provider_id, amount, fee]
		});

		await transaction.execute({
			sql: 'UPDATE users SET credits = credits - ? WHERE id = ?',
			args: [amount + fee, user_id]
		});

		await transaction.commit();
		USER_CACHE.delete(user_id);

		return result.lastInsertRowid as number | undefined;
	} finally {
		transaction.close();
	}
}

/**
 * Update a withdraw request status
 */
export async function update_withdraw_request_status(id: number, status: number) {
	await client.execute({
		sql: 'UPDATE withdraw_requests SET status_id = ? WHERE id = ?',
		args: [status, id]
	});
}

/**
 * Get withdraw request information
 */
export async function get_withdraw_request(id: number) {
	const result = await client.execute({
		sql: 'SELECT withdraw_requests.*, withdraw_requests_status.name AS status_name, withdraw_provider.name AS provider_name FROM withdraw_requests JOIN withdraw_requests_status ON withdraw_requests.status_id = withdraw_requests_status.id JOIN withdraw_provider ON withdraw_requests.provider_id = withdraw_provider.id WHERE withdraw_requests.id = ?',
		args: [id]
	});

	if (result.rows.length == 0) return undefined;

	return {
		id: result.rows[0].id as number,
		fee: result.rows[0].fee as number,
		amount: result.rows[0].amount as number,
		user_id: result.rows[0].user_id as number,
		status_id: result.rows[0].status_id as number,
		status_name: result.rows[0].status_name as string,
		provider_id: result.rows[0].provider_id as number,
		provider_name: result.rows[0].provider_name as string,
		created_at: result.rows[0].created_at as string,
		updated_at: result.rows[0].updated_at as string
	};
}

/**
 * Get all user withdraw requests
 */
export async function get_all_user_withdraw_requests(
	user_id: number,
	limit: number = 10,
	offset: number = 0
) {
	const result = await client.execute({
		sql: 'SELECT withdraw_requests.*, withdraw_requests_status.name AS status_name, withdraw_provider.name AS provider_name FROM withdraw_requests JOIN withdraw_requests_status ON withdraw_requests.status_id = withdraw_requests_status.id JOIN withdraw_provider ON withdraw_requests.provider_id = withdraw_provider.id WHERE withdraw_requests.user_id = ? ORDER BY withdraw_requests.id DESC LIMIT ? OFFSET ?',
		args: [user_id, limit, offset]
	});

	const requests = [];

	for (const row of result.rows) {
		requests.push({
			id: row.id as number,
			fee: row.fee as number,
			amount: row.amount as number,
			status_id: row.status_id as number,
			status_name: row.status_name as string,
			provider_id: row.provider_id as number,
			provider_name: row.provider_name as string,
			created_at: row.created_at as string,
			updated_at: row.updated_at as string
		});
	}

	return requests;
}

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
