import { client } from '$lib/data.js';

type Return = {
	id: number;
	weight: number;
	waste_type: string;
	status: string;
	created_at: string;
};

export async function load({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const status_id = parseInt(url.searchParams.get('status_id') || '0');

	const limit = 10;
	const offset = (page - 1) * limit;

	let sql =
		'SELECT deposit_requests.id AS id, deposit_requests.weight AS weight, waste_types.name AS waste_type, deposit_requests_status.name AS status, deposit_requests.created_at AS created_at FROM deposit_requests INNER JOIN deposit_requests_status ON deposit_requests.status_id = deposit_requests_status.id INNER JOIN waste_types ON deposit_requests.waste_type_id = waste_types.id';
	let args = [];

	if (status_id) {
		sql = `${sql} WHERE deposit_requests.status_id = ?`;
		args.push(status_id);
	}

	sql = `${sql} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
	args.push(limit, offset);

	const results = await client.batch(
		[{ sql, args }, 'SELECT COUNT(*) AS count FROM deposit_requests'],
		'read'
	);

	const deposit_requests = results[0].rows as unknown as Return[];
	const deposit_requests_count = results[1].rows[0].count as number;

	return {
		status_id,
		deposit_requests,
		pages: {
			current: page,
			total: Math.ceil(deposit_requests_count / limit)
		}
	};
}
