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

	return {
		id: result.rows[0].id as number,
		price: result.rows[0].price as number,
		weight: result.rows[0].weight as number,
		user_id: result.rows[0].user_id as number,
		user_name: result.rows[0].user_name as string | undefined,
		user_avatar: result.rows[0].user_avatar as string | undefined,
		user_email: result.rows[0].user_email as string | undefined,
		created_at: result.rows[0].created_at as string,
		updated_at: result.rows[0].updated_at as string,
		status_id: result.rows[0].status_id as number,
		status_name: result.rows[0].status_name as string,
		waste_bank_id: result.rows[0].waste_bank_id as number,
		waste_bank_name: result.rows[0].waste_bank_name as string,
		waste_bank_address: result.rows[0].waste_bank_address as string,
		waste_bank_place_id: result.rows[0].waste_bank_place_id as string,
		waste_type_id: result.rows[0].waste_type_id as number,
		waste_type_name: result.rows[0].waste_type_name as string
	};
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
		console.log('status_id', status_id);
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
			price: row.price as number,
			weight: row.weight as number,
			user_id: row.user_id as number,
			status_id: row.status_id as number,
			status_name: row.status_name as string,
			waste_type_id: row.waste_type_id as number,
			waste_type_name: row.waste_type_name as string,
			waste_bank_id: row.waste_bank_id as number,
			created_at: row.created_at as string,
			updated_at: row.updated_at as string
		});
	}

	return requests;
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

type WasteType = {
	id: number;
	name: string;
	price: number;
};

const waste_type_cache = new Map<number, WasteType>();

/**
 * Get waste type information
 */
export async function get_waste_type(id: number) {
	if (waste_type_cache.has(id)) {
		return waste_type_cache.get(id);
	}

	const types = await get_all_waste_types();
	return types.find((type) => type.id == id);
}

/**
 * Get all waste types information
 */
export async function get_all_waste_types() {
	async function get_from_database() {
		const result = await client.execute('SELECT * FROM waste_types');
		const types = [];

		for (const row of result.rows) {
			const type = {
				id: row.id as number,
				name: row.name as string,
				price: row.price as number
			};

			waste_type_cache.set(type.id, type);
			types.push(type);
		}

		return types;
	}

	if (waste_type_cache.size > 0) {
		// queue a database update
		get_from_database();

		// return cached data
		return Array.from(waste_type_cache.values());
	}

	return await get_from_database();
}

type WasteBank = {
	id: number;
	name: string;
	phone: string;
	address: string;
	place_id: string;
	latitude: number;
	longitude: number;
};

const waste_bank_cache = new Map<number, WasteBank>();

/**
 * Get waste bank information
 */
export async function get_waste_bank(id: number) {
	if (waste_bank_cache.has(id)) {
		return waste_bank_cache.get(id);
	}

	const banks = await get_all_waste_banks();
	return banks.find((bank) => bank.id == id);
}

/**
 * Get all waste banks information
 */
export async function get_all_waste_banks() {
	async function get_from_database() {
		const result = await client.execute('SELECT * FROM waste_banks');
		const banks = [];

		for (const row of result.rows) {
			const bank = {
				id: row.id as number,
				name: row.name as string,
				phone: row.phone as string,
				address: row.address as string,
				place_id: row.place_id as string,
				latitude: row.latitude as number,
				longitude: row.longitude as number
			};

			waste_bank_cache.set(bank.id, bank);
			banks.push(bank);
		}

		return banks;
	}

	if (waste_bank_cache.size > 0) {
		// queue a database update
		get_from_database();

		// return cached data
		return Array.from(waste_bank_cache.values());
	}

	return await get_from_database();
}
