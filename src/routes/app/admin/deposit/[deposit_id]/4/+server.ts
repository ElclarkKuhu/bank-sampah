import { client } from '$lib/data.js';
import { error, redirect } from '@sveltejs/kit';
import { get_deposit_request, update_deposit_request_status } from '$lib/waste.js';
import { USER_CACHE } from '$lib/auth.js';

export async function GET({ locals, params }) {
	const user_id = locals.user_id;
	const deposit_id = Number(params.deposit_id);
	const deposit = await get_deposit_request(deposit_id);

	if (!deposit) throw error(404, 'Deposit not found');
	if (deposit.status_id === 3) {
		const transaction = await client.transaction();

		try {
			await transaction.execute({
				sql: 'UPDATE deposit_requests SET status_id = 4 WHERE id = ?',
				args: [deposit_id]
			});

			await transaction.execute({
				sql: 'UPDATE users SET credits = credits - ? WHERE id = ?',
				args: [deposit.price * deposit.weight, user_id]
			});

			await transaction.commit();
		} finally {
			transaction.close();
			USER_CACHE.delete(deposit.user_id);
		}
	} else {
		await update_deposit_request_status(deposit_id, 4);
	}

	throw redirect(302, `/app/admin/deposit/${deposit_id}`);
}
