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
export async function get_withdraw_request(
	id: number,
	user_info: boolean = false,
	bank_info: boolean = false
) {
	let sql = ['SELECT'];
	let args = [];

	sql.push('withdraw_requests.*,');
	sql.push('withdraw_requests_status.name AS status_name,');
	sql.push('withdraw_provider.name AS provider_name');

	if (user_info) {
		sql.push(', users.name AS user_name');
		sql.push(', users.avatar AS user_avatar');
		sql.push(', users.email AS user_email');
		sql.push(', users.credits AS user_credits');
	}

	if (bank_info) {
		sql.push(', user_bank_accounts.bank_name AS bank_name');
		sql.push(', user_bank_accounts.bank_code AS bank_code');
		sql.push(', user_bank_accounts.account_name AS account_name');
		sql.push(', user_bank_accounts.account_number AS account_number');
	}

	sql.push('FROM withdraw_requests');

	sql.push(
		'JOIN withdraw_requests_status ON withdraw_requests.status_id = withdraw_requests_status.id'
	);
	sql.push('JOIN withdraw_provider ON withdraw_requests.provider_id = withdraw_provider.id');

	if (user_info) {
		sql.push('JOIN users ON withdraw_requests.user_id = users.id');
	}
	if (bank_info) {
		sql.push(
			'LEFT JOIN user_bank_accounts ON withdraw_requests.user_id = user_bank_accounts.user_id'
		);
	}

	sql.push('WHERE withdraw_requests.id = ?');
	args.push(id);

	const result = await client.execute({ sql: sql.join(' '), args });
	if (result.rows.length == 0) return undefined;

	return {
		id: result.rows[0].id as number,
		fee: result.rows[0].fee as number,
		amount: result.rows[0].amount as number,
		user_id: result.rows[0].user_id as number,
		user_name: result.rows[0].user_name as string | undefined,
		user_avatar: result.rows[0].user_avatar as string | undefined,
		user_email: result.rows[0].user_email as string | undefined,
		user_credits: result.rows[0].user_credits as number | undefined,
		bank_name: result.rows[0].bank_name as string | undefined,
		bank_code: result.rows[0].bank_code as string | undefined,
		account_name: result.rows[0].account_name as string | undefined,
		account_number: result.rows[0].account_number as string | undefined,
		status_id: result.rows[0].status_id as number,
		status_name: result.rows[0].status_name as string,
		provider_id: result.rows[0].provider_id as number,
		provider_name: result.rows[0].provider_name as string,
		created_at: result.rows[0].created_at as string,
		updated_at: result.rows[0].updated_at as string
	};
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
	const requests = [];

	for (const row of result.rows) {
		requests.push({
			id: row.id as number,
			fee: row.fee as number,
			amount: row.amount as number,
			user_id: row.user_id as number,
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
