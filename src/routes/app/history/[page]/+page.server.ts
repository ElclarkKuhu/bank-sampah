import { get_withdraw_requests, get_withdraw_requests_count } from '$lib/withdraw';
import { get_deposit_requests, get_deposit_requests_count } from '$lib/deposit';
import { withdraw_status } from '$lib/lists/status.js';

function format_date(date: string) {
	return new Intl.DateTimeFormat('id-ID', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(new Date(date));
}

export async function load({ locals, params }) {
	const page = parseInt(params.page);

	const limit = 4;
	const offset = (page - 1) * limit;

	const deposit_requests = await get_deposit_requests(locals.user_id, limit, offset);
	const withdraw_requests = await get_withdraw_requests(locals.user_id, limit, offset);

	const deposit_requests_count = await get_deposit_requests_count(locals.user_id);
	const withdraw_requests_count = await get_withdraw_requests_count(locals.user_id);

	const deposits = [];
	const withdrawals = [];

	for (const deposit of deposit_requests) {
		deposits.push({
			id: deposit.id,
			title: `Sampah ${deposit.waste_type_name}`,
			subtitle: deposit.status_id === 3 ? format_date(deposit.created_at) : deposit.status_name
		});
	}

	for (const withdraw of withdraw_requests) {
		withdrawals.push({
			id: withdraw.id,
			title: withdraw.provider_name,
			subtitle:
				withdraw.status_id === 3
					? format_date(withdraw.created_at)
					: withdraw_status[withdraw.provider_id][withdraw.status_id - 1].name
		});
	}

	return {
		deposits,
		withdrawals,
		pages: {
			current: page,
			total: Math.max(
				Math.ceil(deposit_requests_count / limit),
				Math.ceil(withdraw_requests_count / limit)
			)
		}
	};
}
