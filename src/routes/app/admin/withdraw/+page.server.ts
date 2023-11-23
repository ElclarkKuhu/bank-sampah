import { get_withdraw_requests, get_withdraw_requests_count } from '$lib/withdraw';

export async function load({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const status_id = parseInt(url.searchParams.get('status_id') || '0');

	const limit = 10;
	const offset = (page - 1) * limit;

	const withdraw_requests = await get_withdraw_requests(0, limit, offset, 'id', 'DESC', status_id);
	const withdraw_requests_count = await get_withdraw_requests_count();

	return {
		status_id,
		pages: {
			current: page,
			total: Math.ceil(withdraw_requests_count / limit)
		},
		withdraw_requests
	};
}
