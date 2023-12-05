import { client } from '$lib/data.js';

type Return = {
	id: number;
	amount: number;
	status_id: number;
	provider_id: number;
	created_at: string;
};

export async function load({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const status_id = parseInt(url.searchParams.get('status_id') || '0');

	const limit = 10;
	const offset = (page - 1) * limit;

	let sql =
		'SELECT withdraw_requests.id AS id, withdraw_requests.amount AS amount, withdraw_requests.status_id AS status_id, withdraw_requests.provider_id AS provider_id, withdraw_requests.created_at AS created_at FROM withdraw_requests';
	let args = [];

	if (status_id) {
		sql = `${sql} WHERE withdraw_requests.status_id = ?`;
		args.push(status_id);
	}

	sql = `${sql} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
	args.push(limit, offset);

	const results = await client.batch(
		[{ sql, args }, 'SELECT COUNT(*) AS count FROM withdraw_requests'],
		'read'
	);

	const withdraw_requests = results[0].rows as unknown as Return[];
	const withdraw_requests_count = results[1].rows[0].count as number;

	return {
		status_id,
		withdraw_requests,
		pages: {
			current: page,
			total: Math.ceil(withdraw_requests_count / limit)
		}
	};
}
