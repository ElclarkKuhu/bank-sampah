import { client } from '$lib/data.js';
import { get_user_by_id } from '$lib/auth';
import { redirect } from '@sveltejs/kit';

type History = {
	id: string;
	type: string;
	status: string;
	created_at: string;
	what: string | null;
};

export async function load({ locals, cookies }) {
	const user = await get_user_by_id(locals.user_id);
	if (!user) {
		cookies.delete('token');
		throw redirect(302, '/login');
	}

	const limit = 5;
	const result = await client.execute({
		sql: "SELECT 'deposit' AS type, deposit_requests.id AS id, waste_types.name AS what, deposit_requests_status.name AS status, deposit_requests.created_at AS created_at FROM deposit_requests INNER JOIN deposit_requests_status ON deposit_requests.status_id = deposit_requests_status.id INNER JOIN waste_types ON deposit_requests.waste_type_id = waste_types.id WHERE deposit_requests.user_id = ? UNION SELECT 'withdraw' AS type, withdraw_requests.id AS id, withdraw_requests.amount AS what, withdraw_requests_status.name AS status, withdraw_requests.created_at AS created_at FROM withdraw_requests JOIN withdraw_requests_status ON withdraw_requests.status_id = withdraw_requests_status.id WHERE withdraw_requests.user_id = ? ORDER BY created_at DESC LIMIT ?",
		args: [locals.user_id, locals.user_id, limit]
	});

	return {
		name: user.name,
		avatar: user.avatar,
		credits: user.credits,
		histories: result.rows as unknown as History[]
	};
}
