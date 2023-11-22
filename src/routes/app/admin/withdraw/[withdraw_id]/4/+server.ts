import { error, redirect } from '@sveltejs/kit';

import { client } from '$lib/data.js';
import { USER_CACHE } from '$lib/auth.js';
import { get_withdraw_request } from '$lib/credits';

export async function GET({ locals, params }) {
	const user_id = locals.user_id;
	const withdraw_id = Number(params.withdraw_id);
	const withdraw = await get_withdraw_request(withdraw_id);

	if (!withdraw) throw error(404, 'withdraw not found');

	const transaction = await client.transaction();

	try {
		await transaction.execute({
			sql: 'UPDATE withdraw_requests SET status_id = 4 WHERE id = ?',
			args: [withdraw_id]
		});

		await transaction.execute({
			sql: 'UPDATE users SET credits = credits + ? WHERE id = ?',
			args: [withdraw.amount + withdraw.fee, user_id]
		});

		await transaction.commit();
	} finally {
		transaction.close();
		USER_CACHE.delete(withdraw.user_id);
	}

	throw redirect(302, `/app/admin/withdraw/${withdraw_id}`);
}
