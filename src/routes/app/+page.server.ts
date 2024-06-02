import { client } from '$lib/data';
import { get_user_by_id } from '$lib/auth';
import { redirect } from '@sveltejs/kit';

export async function load({ locals, cookies }) {
	const user = await get_user_by_id(locals.user_id);
	if (!user) {
		cookies.delete('token', { path: '/' });
		throw redirect(302, '/login');
	}

	const limit = 5;
	const result = await client.execute({
		sql: "SELECT 'withdraw' AS type, withdraw_requests.id AS id, withdraw_requests.amount AS what, null AS status, withdraw_requests.status_id AS status_id, withdraw_requests.provider_id AS provider_id, withdraw_requests.created_at AS created_at FROM withdraw_requests WHERE withdraw_requests.user_id = ? UNION ALL SELECT 'deposit' AS type, deposit_requests.id AS id, waste_types.name AS what, deposit_requests_status.name AS status, null AS status_id, null AS provider_id, deposit_requests.created_at AS created_at FROM deposit_requests INNER JOIN deposit_requests_status ON deposit_requests.status_id = deposit_requests_status.id INNER JOIN waste_types ON deposit_requests.waste_type_id = waste_types.id WHERE deposit_requests.user_id = ? ORDER BY created_at DESC LIMIT ?",
		args: [locals.user_id, locals.user_id, limit]
	});

	return {
		name: user.name,
		avatar: user.avatar,
		credits: user.credits,
		histories: result.rows as unknown as List.History[]
	};
}
