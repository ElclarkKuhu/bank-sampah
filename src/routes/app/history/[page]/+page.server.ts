import { get_withdraw_requests, get_withdraw_requests_count } from '$lib/withdraw';
import { get_deposit_requests, get_deposit_requests_count } from '$lib/deposit';

export async function load({ locals, params }) {
	const page = parseInt(params.page);

	const limit = 4;
	const offset = (page - 1) * limit;

	const deposit_requests = await get_deposit_requests(locals.user_id, limit, offset);
	const withdraw_requests = await get_withdraw_requests(locals.user_id, limit, offset);

	const deposit_requests_count = await get_deposit_requests_count(locals.user_id);
	const withdraw_requests_count = await get_withdraw_requests_count(locals.user_id);

	return {
		page,
		total_pages: Math.max(
			Math.ceil(deposit_requests_count / limit),
			Math.ceil(withdraw_requests_count / limit)
		),
		deposit_requests,
		withdraw_requests
	};
}
