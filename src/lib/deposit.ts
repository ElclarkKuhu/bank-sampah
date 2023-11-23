import { client } from './data';

/**
 * Create a deposit request
 */
export async function create_deposit_request(
	user_id: number,
	waste_type_id: number,
	waste_bank_id: number,
	weight: number,
	price: number
) {
	const result = await client.execute({
		sql: 'INSERT INTO deposit_requests (user_id, waste_type_id, waste_bank_id, weight, price) VALUES (?, ?, ?, ?, ?)',
		args: [user_id, waste_type_id, waste_bank_id, weight, price]
	});

	return result.lastInsertRowid as number | undefined;
}

/**
 * Update a deposit request status
 */
export async function update_deposit_request_status(id: number, status: number) {
	await client.execute({
		sql: 'UPDATE deposit_requests SET status_id = ? WHERE id = ?',
		args: [status, id]
	});
}

/**
 * Get deposit request information
 */
export async function get_deposit_request(id: number, user_info: boolean = false) {
	let sql = ['SELECT'];
	let args = [];

	sql.push('deposit_requests.*,');
	sql.push('deposit_requests_status.name AS status_name,');
	sql.push('waste_banks.name AS waste_bank_name,');
	sql.push('waste_banks.address AS waste_bank_address,');
	sql.push('waste_banks.place_id AS waste_bank_place_id,');
	sql.push('waste_types.name AS waste_type_name');

	if (user_info) {
		sql.push(', users.name AS user_name');
		sql.push(', users.avatar AS user_avatar');
		sql.push(', users.email AS user_email');
	}

	sql.push('FROM deposit_requests');

	sql.push(
		'JOIN deposit_requests_status ON deposit_requests.status_id = deposit_requests_status.id'
	);
	sql.push('JOIN waste_banks ON deposit_requests.waste_bank_id = waste_banks.id');
	sql.push('JOIN waste_types ON deposit_requests.waste_type_id = waste_types.id');

	if (user_info) {
		sql.push('JOIN users ON deposit_requests.user_id = users.id');
	}

	sql.push('WHERE deposit_requests.id = ?');
	args.push(id);

	const result = await client.execute({ sql: sql.join(' '), args });
	if (result.rows.length == 0) return undefined;

	return result.rows[0] as unknown as Deposit.Request;
}

/**
 * Get multiple deposit request information
 */
export async function get_deposit_requests(
	user_id?: number,
	limit: number = 10,
	offset: number = 0,
	order_by: string = 'id',
	order: string = 'DESC',
	status_id?: number
) {
	let sql =
		'SELECT deposit_requests.*, deposit_requests_status.name AS status_name, waste_types.name AS waste_type_name FROM deposit_requests JOIN deposit_requests_status ON deposit_requests.status_id = deposit_requests_status.id JOIN waste_types ON deposit_requests.waste_type_id = waste_types.id';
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
	return result.rows as unknown as Deposit.Request[];
}

/**
 * Get deposit requests count
 */
export async function get_deposit_requests_count(user_id?: number, status_id?: number) {
	let sql = 'SELECT COUNT(*) AS count FROM deposit_requests';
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

	const result = await client.execute({ sql, args });
	return result.rows[0].count as number;
}

let waste_type_cache: Deposit.Waste.Type[] = [];
let waste_type_cache_next_update = Date.now() + 7200000;

/**
 * Get waste type information
 */
export async function get_waste_type(id: number) {
	let types = waste_type_cache;
	if (types.length == 0) types = await get_all_waste_types();
	return types.find((type) => type.id == id);
}

/**
 * Get all waste types information
 */
export async function get_all_waste_types() {
	if (waste_type_cache.length > 0) {
		if (Date.now() < waste_type_cache_next_update) {
			return waste_type_cache;
		}
	}

	const result = await client.execute('SELECT * FROM waste_types');
	waste_type_cache = result.rows as unknown as Deposit.Waste.Type[];
	waste_type_cache_next_update = Date.now() + 7200000;
	return result.rows as unknown as Deposit.Waste.Type[];
}

/**
 * Update waste type price
 */
export async function update_waste_type_price(id: number, price: number) {
	const result = await client.execute({
		sql: 'UPDATE waste_types SET price = ? WHERE id = ?',
		args: [price, id]
	});

	waste_type_cache = [];
	waste_type_cache_next_update = 0;

	return result.rowsAffected > 0;
}

/**
 * Update multiple waste types price
 */
export async function update_waste_types_price(
	types: {
		id: number;
		price: number;
	}[]
) {
	const transaction = await client.transaction();

	try {
		for (const type of types) {
			await transaction.execute({
				sql: 'UPDATE waste_types SET price = ? WHERE id = ?',
				args: [type.price, type.id]
			});
		}

		waste_type_cache = [];
		waste_type_cache_next_update = 0;

		await transaction.commit();
	} catch (error) {
		await transaction.rollback();
		throw error;
	} finally {
		transaction.close();
	}
}

let waste_bank_cache: Deposit.Waste.Bank[] = [];
let waste_bank_cache_next_update = Date.now() + 7200000;

/**
 * Get waste bank information
 */
export async function get_waste_bank(id: number) {
	let banks = waste_bank_cache;
	if (banks.length == 0) banks = await get_all_waste_banks();
	return banks.find((bank) => bank.id == id);
}

/**
 * Get all waste banks information
 */
export async function get_all_waste_banks() {
	if (waste_bank_cache.length > 0) {
		if (Date.now() < waste_bank_cache_next_update) {
			return waste_bank_cache;
		}
	}

	const result = await client.execute('SELECT * FROM waste_banks');
	waste_bank_cache = result.rows as unknown as Deposit.Waste.Bank[];
	waste_bank_cache_next_update = Date.now() + 7200000;
	return result.rows as unknown as Deposit.Waste.Bank[];
}
