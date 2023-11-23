import { get_deposit_requests, get_deposit_requests_count } from '$lib/deposit';

export async function load({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const status_id = parseInt(url.searchParams.get('status_id') || '0');

	const limit = 10;
	const offset = (page - 1) * limit;

	const deposit_requests = await get_deposit_requests(0, limit, offset, 'id', 'DESC', status_id);
	const deposit_requests_count = await get_deposit_requests_count(undefined, status_id);

	return {
		status_id,
		pages: {
			current: page,
			total: Math.ceil(deposit_requests_count / limit)
		},
		deposit_requests
	};
}
