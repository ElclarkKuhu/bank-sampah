import { redirect } from '@sveltejs/kit';
import { get_user_by_id } from '$lib/auth';
import { get_withdraw_requests } from '$lib/withdraw';
import { get_deposit_requests } from '$lib/deposit';
import { withdraw_status } from '$lib/lists/status';

type History = {
	title: string;
	subtitle: string;
	url: string;
	icon: string;
	date: number;
};

function format_date(date: string) {
	return new Intl.DateTimeFormat('id-ID', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(new Date(date));
}

export async function load({ locals, cookies }) {
	const user = await get_user_by_id(locals.user_id);
	if (!user) {
		cookies.delete('token');
		throw redirect(302, '/login');
	}

	const [deposit_requests, withdraw_requests] = await Promise.all([
		get_deposit_requests(locals.user_id, 5, 0),
		get_withdraw_requests(locals.user_id, 5, 0)
	]);

	const histories: History[] = [];

	for (const deposit of deposit_requests) {
		histories.push({
			title: `Setor ${deposit.waste_type_name}`,
			subtitle: deposit.status_id === 3 ? format_date(deposit.created_at) : deposit.status_name,
			url: `/app/deposit/${deposit.id}`,
			icon: 'keyboard_arrow_up',
			date: new Date(deposit.created_at).getTime()
		});
	}

	for (const withdraw of withdraw_requests) {
		histories.push({
			title: 'Tarik Saldo',
			subtitle:
				withdraw.status_id === 3
					? format_date(withdraw.created_at)
					: withdraw_status[withdraw.provider_id][withdraw.status_id - 1].name,
			url: `/app/withdraw/${withdraw.id}`,
			icon: 'attach_money',
			date: new Date(withdraw.created_at).getTime()
		});
	}

	histories.sort((a, b) => b.date - a.date);

	return {
		name: user.name,
		avatar: user.avatar,
		credits: user.credits,
		histories: histories.slice(0, 5)
	};
}
