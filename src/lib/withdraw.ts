import { client } from './data';

/**
 * Get user bank account information
 */
export async function get_user_bank_account(id: number) {
	const result = await client.execute({
		sql: 'SELECT * FROM user_bank_accounts WHERE user_id = ?',
		args: [id]
	});

	if (result.rows.length !== 0) {
		return result.rows[0] as unknown as Bank.Account;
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

	const result = await client.execute({ sql, args });
	return result.rowsAffected > 0;
}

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
export async function get_withdraw_request(
	id: number,
	user_info: boolean = false,
	bank_info: boolean = false
) {
	let sql = ['SELECT'];
	let args = [];

	sql.push('withdraw_requests.*,');
	sql.push('withdraw_provider.name AS provider_name');

	if (user_info) {
		sql.push(', users.name AS user_name');
		sql.push(', users.avatar AS user_avatar');
		sql.push(', users.email AS user_email');
		sql.push(', users.credits AS user_withdraw');
	}

	if (bank_info) {
		sql.push(', user_bank_accounts.bank_name AS bank_name');
		sql.push(', user_bank_accounts.bank_code AS bank_code');
		sql.push(', user_bank_accounts.account_name AS account_name');
		sql.push(', user_bank_accounts.account_number AS account_number');
	}

	sql.push('FROM withdraw_requests');

	sql.push('JOIN withdraw_provider ON withdraw_requests.provider_id = withdraw_provider.id');
	if (user_info) sql.push('JOIN users ON withdraw_requests.user_id = users.id');
	if (bank_info) {
		sql.push(
			'LEFT JOIN user_bank_accounts ON withdraw_requests.user_id = user_bank_accounts.user_id'
		);
	}

	sql.push('WHERE withdraw_requests.id = ?');
	args.push(id);

	const result = await client.execute({ sql: sql.join(' '), args });
	if (result.rows.length == 0) return undefined;

	return result.rows[0] as unknown as Withdraw.Request;
}

/**
 * Get all withdraw requests
 */
export async function get_withdraw_requests(
	user_id?: number,
	limit: number = 10,
	offset: number = 0,
	order_by: string = 'id',
	order: string = 'DESC',
	status_id?: number
) {
	let sql =
		'SELECT withdraw_requests.*, withdraw_requests_status.name AS status_name, withdraw_provider.name AS provider_name FROM withdraw_requests JOIN withdraw_requests_status ON withdraw_requests.status_id = withdraw_requests_status.id JOIN withdraw_provider ON withdraw_requests.provider_id = withdraw_provider.id';
	let args = [];

	if (user_id) {
		sql = sql + ' WHERE user_id = ?';
		args.push(user_id);
	}

	if (status_id) {
		if (user_id) {
			sql = sql + ' AND status_id = ?';
		} else {
			sql = sql + ' WHERE status_id = ?';
		}

		args.push(status_id);
	}

	sql = `${sql} ORDER BY ${order_by} ${order} LIMIT ? OFFSET ?`;
	args.push(limit, offset);

	const result = await client.execute({ sql, args });
	return result.rows as unknown as Withdraw.Request[];
}

/**
 * Get withdraw requests count
 */
export async function get_withdraw_requests_count(user_id?: number) {
	let sql = 'SELECT COUNT(*) AS count FROM withdraw_requests';
	let args = [];

	if (user_id) {
		sql = sql + ' WHERE user_id = ?';
		args.push(user_id);
	}

	const result = await client.execute({ sql, args });
	return result.rows[0].count as number;
}

let withdraw_provider_cache: Withdraw.Provider[] = [];
let withdraw_provider_cache_next_update = 0;

/**
 * Get withdraw provider information
 */
export async function get_withdraw_provider(id: number) {
	let providers = withdraw_provider_cache;
	if (providers.length == 0) providers = await get_all_withdraw_providers();
	return providers.find((provider) => provider.id == id);
}

/**
 * Get all withdraw providers information
 */
export async function get_all_withdraw_providers() {
	if (withdraw_provider_cache.length > 0) {
		if (Date.now() < withdraw_provider_cache_next_update) {
			return withdraw_provider_cache;
		}
	}
	const result = await client.execute('SELECT * FROM withdraw_provider');
	withdraw_provider_cache = result.rows as unknown as Withdraw.Provider[];
	withdraw_provider_cache_next_update = Date.now() + 7200000;
	return result.rows as unknown as Withdraw.Provider[];
}

/**
 * Update withdraw provider fee
 */
export async function update_withdraw_provider_fee(id: number, fee: number) {
	const result = await client.execute({
		sql: 'UPDATE withdraw_provider SET fee = ? WHERE id = ?',
		args: [fee, id]
	});

	return result.rowsAffected > 0;
}

/**
 * Update multiple withdraw provider fee
 */
export async function update_withdraw_providers_fee(providers: { id: number; fee: number }[]) {
	const transaction = await client.transaction();

	try {
		for (const provider of providers) {
			await transaction.execute({
				sql: 'UPDATE withdraw_provider SET fee = ? WHERE id = ?',
				args: [provider.fee, provider.id]
			});
		}

		await transaction.commit();
	} catch (error) {
		await transaction.rollback();
		throw error;
	} finally {
		withdraw_provider_cache = [];
		withdraw_provider_cache_next_update = 0;

		transaction.close();
	}
}
