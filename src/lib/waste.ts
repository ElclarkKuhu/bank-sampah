import { client } from './data';

/**
 * Get user deposit and withdraw history
 */
export async function get_history(user_id: number): Promise<any> {
	const results = await client.batch([
		{
			sql: 'SELECT deposit_requests.*, deposit_requests_status.name AS status_name, waste_types.name AS waste_type_name FROM deposit_requests JOIN deposit_requests_status ON deposit_requests.status_id = deposit_requests_status.id JOIN waste_types ON deposit_requests.waste_type_id = waste_types.id WHERE user_id = ?',
			args: [user_id]
		},
		{
			sql: 'SELECT withdraw_requests.*, withdraw_requests_status.name AS status_name, withdraw_provider.name AS provider_name FROM withdraw_requests JOIN withdraw_requests_status ON withdraw_requests.status_id = withdraw_requests_status.id JOIN withdraw_provider ON withdraw_requests.provider_id = withdraw_provider.id WHERE user_id = ?',
			args: [user_id]
		}
	]);

	const history = [];

	for (const deposit_request of results[0].rows) {
		history.push({
			type: 'deposit',
			id: deposit_request.id as number,
			price: deposit_request.price as number,
			weight: deposit_request.weight as number,
			status_id: deposit_request.status_id as number,
			status_name: deposit_request.status_name as string,
			waste_type_id: deposit_request.waste_type_id as number,
			waste_type_name: deposit_request.waste_type_name as string,
			waste_bank_id: deposit_request.waste_bank_id as number,
			created_at: deposit_request.created_at as string,
			updated_at: deposit_request.updated_at as string
		});
	}

	for (const withdraw_request of results[1].rows) {
		history.push({
			type: 'withdraw',
			id: withdraw_request.id as number,
			fee: withdraw_request.fee as number,
			amount: withdraw_request.amount as number,
			status_id: withdraw_request.status_id as number,
			status_name: withdraw_request.status_name as string,
			provider_id: withdraw_request.provider_id as number,
			provider_name: withdraw_request.provider_name as string,
			created_at: withdraw_request.created_at as string,
			updated_at: withdraw_request.updated_at as string
		});
	}

	history.sort((a, b) => {
		return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
	});

	return history;
}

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

	return result.lastInsertRowid;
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
export async function get_deposit_request(id: number) {
	const result = await client.execute({
		sql: 'SELECT deposit_requests.*, deposit_requests_status.name AS status_name, waste_banks.name AS waste_bank_name, waste_banks.address AS waste_bank_address, waste_banks.place_id AS waste_bank_place_id, waste_types.name AS waste_type_name FROM deposit_requests JOIN deposit_requests_status ON deposit_requests.status_id = deposit_requests_status.id JOIN waste_banks ON deposit_requests.waste_bank_id = waste_banks.id JOIN waste_types ON deposit_requests.waste_type_id = waste_types.id WHERE deposit_requests.id = ?',
		args: [id]
	});

	if (result.rows.length == 0) {
		return undefined;
	}

	return {
		id: result.rows[0].id as number,
		user_id: result.rows[0].user_id as number,
		weight: result.rows[0].weight as number,
		price: result.rows[0].price as number,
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
 * Create a withdraw request
 */
export async function create_withdraw_request(
	user_id: number,
	provider_id: number,
	amount: number,
	fee: number
) {
	const result = await client.execute({
		sql: 'INSERT INTO withdraw_requests (user_id, provider_id, amount, fee) VALUES (?, ?, ?, ?)',
		args: [user_id, provider_id, amount, fee]
	});

	return result.lastInsertRowid;
}

/**
 * Update a withdraw request status
 * @param {number} id
 * @param {number} status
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
		sql: 'SELECT * FROM withdraw_requests WHERE id = ?',
		args: [id]
	});

	if (result.rows.length == 0) {
		return undefined;
	}

	return {
		id: result.rows[0].id as number,
		user_id: result.rows[0].user_id as number,
		provider_id: result.rows[0].provider_id as number,
		amount: result.rows[0].amount as number,
		status_id: result.rows[0].status_id as number,
		created_at: result.rows[0].created_at as string,
		updated_at: result.rows[0].updated_at as string
	};
}

type WasteType = {
	id: number;
	name: string;
	price: number;
};

type WasteBank = {
	id: number;
	name: string;
	phone: string;
	address: string;
	place_id: string;
	latitude: number;
	longitude: number;
};

type WithdrawProvider = {
	id: number;
	fee: number;
	name: string;
	minimum: number;
	require_bank_account: boolean;
};

const waste_type_cache = new Map<number, WasteType>();
const waste_bank_cache = new Map<number, WasteBank>();
const withdraw_provider_cache = new Map<number, WithdrawProvider>();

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
