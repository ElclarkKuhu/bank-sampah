import { client } from '$lib/data.js';

export async function load({ locals, params }) {
	const page = parseInt(params.page);

	const limit = 10;
	const offset = (page - 1) * limit;

	const results = await client.batch(
		[
			{
				sql: "SELECT 'deposit' AS type, deposit_requests.id AS id, waste_types.name AS what, deposit_requests_status.name AS status, deposit_requests.created_at AS created_at FROM deposit_requests INNER JOIN deposit_requests_status ON deposit_requests.status_id = deposit_requests_status.id INNER JOIN waste_types ON deposit_requests.waste_type_id = waste_types.id WHERE deposit_requests.user_id = ? UNION SELECT 'withdraw' AS type, withdraw_requests.id AS id, withdraw_requests.amount AS what, withdraw_requests_status.name AS status, withdraw_requests.created_at AS created_at FROM withdraw_requests JOIN withdraw_requests_status ON withdraw_requests.status_id = withdraw_requests_status.id WHERE withdraw_requests.user_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?",
				args: [locals.user_id, locals.user_id, limit, offset]
			},
			{
				sql: 'SELECT COUNT(*) AS count FROM deposit_requests WHERE user_id = ?',
				args: [locals.user_id]
			},
			{
				sql: 'SELECT COUNT(*) AS count FROM withdraw_requests WHERE user_id = ?',
				args: [locals.user_id]
			}
		],
		'read'
	);

	const histories = results[0].rows as unknown as History[];
	const deposit_requests_count = results[1].rows[0].count as number;
	const withdraw_requests_count = results[2].rows[0].count as number;
	const total = deposit_requests_count + withdraw_requests_count;

	return {
		histories,
		pages: {
			current: page,
			total: Math.ceil(total / limit)
		}
	};
}
