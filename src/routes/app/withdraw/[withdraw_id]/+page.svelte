<script lang="ts">
	import '$styles/button.css';
	import { page } from '$app/stores';
	import Header from '$lib/components/appbar.svelte';

	// PageData
	export let data;
	const withdraw_id = $page.params.withdraw_id;

	function format_date(time: string) {
		const date = new Date(time);
		const options = {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: 'numeric',
			minute: 'numeric'
		} as Intl.DateTimeFormatOptions;
		return new Intl.DateTimeFormat('id-ID', options).format(date);
	}

	function left_pad(num: number, size: number) {
		let s = num + '';
		while (s.length < size) s = '0' + s;
		return s;
	}

	const about_status = [
		'Permintaan penarikan saldo sedang menunggu konfirmasi dari admin.',
		'Permintaan penarikan saldo sedang diproses. Proses penarikan dapat memakan waktu 1-3 hari kerja.',
		'Permintaan penarikan saldo telah selesai. Saldo telah berhasil ditarik.',
		'Permintaan penarikan saldo telah dibatalkan. Saldo tidak berhasil ditarik.'
	];
</script>

<svelte:head>
	<title>#{withdraw_id} Tarik Saldo</title>
</svelte:head>

<Header title="Tarik Saldo" />

<section class="status-wrapper">
	<div class="status container center">
		<h3 class="text-headline-small" style="margin: 0 0 0.25rem 0;">
			{data.status_name}
		</h3>
		<p style="margin: 0;">
			{about_status[data.status_id - 1]}
		</p>
	</div>
</section>

<section class="detail-wrapper">
	<div class="detail container center">
		<div class="row">
			<span class="title">Kode Transaksi</span>
			<span class="value">#{left_pad(data.id, 4)}</span>
		</div>
		<div class="row">
			<span class="title">Tanggal Penarikan</span>
			<span class="value">
				{format_date(data.created_at)}
			</span>
		</div>
		<div class="row">
			<span class="title">Status Penarikan</span>
			<span class="value">{data.status_name}</span>
		</div>
		<div class="row">
			<span class="title">Metode Penarikan</span>
			<span class="value">{data.provider_name}</span>
		</div>

		<div class="separator" />

		<div class="row">
			<span class="title">Jumlah Penarikan</span>
			<span class="value">Rp{data.amount.toLocaleString('id-ID')}</span>
		</div>
		<div class="row">
			<span class="title">Biaya Admin</span>
			<span class="value">Rp{data.fee.toLocaleString('id-ID')}</span>
		</div>

		<div class="separator" />

		<div class="row" style="font-weight: 600;">
			<span>Total Penarikan</span>
			<span>
				Rp{(data.amount + data.fee).toLocaleString('id-ID')}
			</span>
		</div>
	</div>
</section>

<style>
	.status-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
	}

	.status {
		padding: 1rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-5);
	}

	.detail-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
	}

	.detail {
		padding: 0.5rem;
	}

	.row {
		display: flex;
		justify-content: space-between;
	}

	.title {
		font-weight: 300;
		opacity: 0.75;
	}

	.value {
		text-align: right;
	}

	.separator {
		opacity: 0.5;
		margin: 0.5rem 0;
		border-bottom: 1px solid var(--color-outline);
	}
</style>
