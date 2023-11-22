import { error, redirect } from '@sveltejs/kit';

import { client } from '$lib/data';
import { USER_CACHE } from '$lib/auth';
import { get_withdraw_request, update_withdraw_request_status } from '$lib/credits';

export async function GET({ locals, params }) {
	const user_id = locals.user_id;
	const withdraw_id = Number(params.withdraw_id);
	const withdraw = await get_withdraw_request(withdraw_id);

	if (!withdraw) throw error(404, 'withdraw not found');
	if (withdraw.status_id === 2) {
		await update_withdraw_request_status(withdraw_id, 3);
	} else if (withdraw.status_id === 4) {
		const transaction = await client.transaction();

		try {
			await transaction.execute({
				sql: 'UPDATE withdraw_requests SET status_id = 3 WHERE id = ?',
				args: [withdraw_id]
			});

			await transaction.execute({
				sql: 'UPDATE users SET credits = credits - ? WHERE id = ?',
				args: [withdraw.amount + withdraw.fee, user_id]
			});

			await transaction.commit();
		} finally {
			transaction.close();
			USER_CACHE.delete(withdraw.user_id);
		}
	} else {
		throw error(403, 'Forbidden');
	}

	throw redirect(302, `/app/admin/withdraw/${withdraw_id}`);
}
