import { withdraw_status } from '$lib/lists/status.js';
import { get_withdraw_requests, get_withdraw_requests_count } from '$lib/withdraw';

export async function load({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const status_id = parseInt(url.searchParams.get('status_id') || '0');

	const limit = 10;
	const offset = (page - 1) * limit;

	const withdraw_requests = await get_withdraw_requests(0, limit, offset, 'id', 'DESC', status_id);
	const withdraw_requests_count = await get_withdraw_requests_count();

	const withdrawals = [];

	for (const withdraw_request of withdraw_requests) {
		withdrawals.push({
			id: withdraw_request.id,
			title: withdraw_request.provider_name,
			subtitle: withdraw_status[withdraw_request.provider_id][withdraw_request.status_id - 1].name,
			amount: withdraw_request.amount
		});
	}

	return {
		status_id,
		withdrawals,
		pages: {
			current: page,
			total: Math.ceil(withdraw_requests_count / limit)
		}
	};
}
