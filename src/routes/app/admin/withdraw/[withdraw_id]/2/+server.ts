import { error, redirect } from '@sveltejs/kit';
import { get_withdraw_request, update_withdraw_request_status } from '$lib/withdraw';

export async function GET({ params }) {
	const withdraw_id = Number(params.withdraw_id);
	const withdraw = await get_withdraw_request(withdraw_id);

	if (!withdraw) throw error(404, 'withdraw not found');
	if (withdraw.status_id !== 1) throw error(403, 'Forbidden');

	await update_withdraw_request_status(withdraw_id, 2);
	throw redirect(302, `/app/admin/withdraw/${withdraw_id}`);
}
