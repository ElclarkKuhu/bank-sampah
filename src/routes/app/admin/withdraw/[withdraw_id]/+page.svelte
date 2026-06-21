<script lang="ts">
	import { onMount } from 'svelte';
	import '$styles/button.css';
	import { page } from '$app/stores';
	import Header from '$lib/components/appbar.svelte';
	import { withdraw_status } from '$lib/lists/status';

	// PageData
	export let data;
	const withdraw_id = $page.params.withdraw_id;

	let mounted = false;
	onMount(() => {
		mounted = true;
	});

	function format_date(time: string) {
		const date = new Date(time.replace(' ', 'T') + 'Z');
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
		'Mohon konfirmasi transaksi penarikan saldo ini.',
		'Silahkan mentransfer saldo ke rekening nasabah. Pastikan saldo yang ditransfer sesuai dengan jumlah yang tertera.',
		'Permintaan penarikan saldo telah selesai.',
		'Permintaan penarikan saldo telah dibatalkan.'
	];
</script>

<svelte:head>
	<title>#{withdraw_id} Tarik Saldo</title>
</svelte:head>

<Header title="Tarik Saldo" back_href="/app/admin/withdraw?status_id=1" />

<section class="status-wrapper">
	<div class="status container center">
		<h3 class="text-headline-small" style="margin: 0 0 0.25rem 0;">
			{withdraw_status[data.provider_id][data.status_id - 1].name}
		</h3>
		<p style="margin: 0;">
			{about_status[data.status_id - 1]}
		</p>
	</div>
</section>

{#if data.provider_id === 2 && data.status_id === 2}
	<section class="bank-info-wrapper">
		<div class="bank-info container center">
			{#if data.bank_code}
				<div class="row">
					<span class="title">Kode</span>
					<span class="value">{data.bank_code}</span>
				</div>
			{/if}

			{#if data.bank_name}
				<div class="row">
					<span class="title">Bank</span>
					<span class="value">{data.bank_name}</span>
				</div>
			{/if}

			{#if data.account_name}
				<div class="row">
					<span class="title">Atas Nama</span>
					<span class="value">{data.account_name}</span>
				</div>
			{/if}

			<div class="row">
				<span class="title">Nama Rekening</span>
				<span class="value">{data.account_number}</span>
			</div>

			<div class="row">
				<span class="title">Jumlah Transfer</span>
				<span class="value">Rp{data.amount.toLocaleString('id-ID')}</span>
			</div>

			<div class="text-body-small text-error" style="margin-top: 0.5rem;">
				PERINGATAN: Pastikan jumlah yang ditransfer sesuai dengan <span style="font-weight: 700;"
					>Jumlah Transfer</span
				> Bukan Total.
			</div>
		</div>
	</section>
{/if}

<section class="action-wrapper">
	<div class="action container center" class:one={data.status_id === 3 || data.status_id === 4}>
		{#if data.status_id === 1}
			<a
				class="button primary"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/withdraw/' + withdraw_id + '/2'}>Proses</a
			>
			<a
				class="button"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/withdraw/' + withdraw_id + '/4'}>Tolak</a
			>
		{:else if data.status_id === 2}
			<a
				class="button primary"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/withdraw/' + withdraw_id + '/3'}
			>
				Selesai
			</a>
			<a
				class="button"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/withdraw/' + withdraw_id + '/4'}>Tolak</a
			>
		{:else if data.status_id === 3}
			<a
				class="button"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/withdraw/' + withdraw_id + '/4'}
			>
				Kembalikan Saldo
			</a>
			<div class="text-body-small text-error" style="text-align: center;">
				PERINGATAN: Ini tidak mengembalikan saldo yang telah ditransfer ke rekening nasabah.
			</div>
			<div class="text-body-small" style="text-align: center; opacity: 0.8;">
				Saldo Nasabah akan bertambah Rp{(data.amount + data.fee).toLocaleString('id-ID')} dan status
				transaksi akan berubah menjadi <span class="bold">Dibatalkan</span>.
			</div>
		{:else if data.status_id === 4}
			<a
				class="button"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/withdraw/' + withdraw_id + '/3'}
			>
				Selesaikan
			</a>
			<span class="text-body-small" style="text-align: center; opacity: 0.8;">
				Saldo Nasabah akan berkurang Rp{(data.amount + data.fee).toLocaleString('id-ID')} dan status
				transaksi akan berubah menjadi <span class="bold">Selesai</span>.
			</span>
		{/if}
	</div>
</section>

<section class="detail-wrapper">
	<div class="detail container center">
		<div class="row">
			<span class="title">Nama Nasabah</span>
			<span class="value">{data.user_name}</span>
		</div>
		<div class="row">
			<span class="title">Email Nasabah</span>
			<span class="value">{data.user_email}</span>
		</div>

		<div class="separator" />

		<div class="row">
			<span class="title">Kode Transaksi</span>
			<span class="value">#{left_pad(data.id, 4)}</span>
		</div>
		<div class="row">
			<span class="title">Tanggal Penarikan</span>
			<span class="value">
				{#if mounted}
					{format_date(data.created_at)}
				{/if}
			</span>
		</div>
		<div class="row">
			<span class="title">Status Penarikan</span>
			<span class="value">{withdraw_status[data.provider_id][data.status_id - 1].name}</span>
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
			<span>Total</span>
			<span>Rp{(data.amount + data.fee).toLocaleString('id-ID')}</span>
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

	.bank-info-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
	}

	.bank-info {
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

	.action-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
	}

	.action {
		display: grid;
		grid-template-columns: 1fr 1fr;

		gap: 0.5rem;
		padding: 0.5rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-5);
	}

	.one {
		grid-template-columns: 1fr;
	}

	.bold {
		font-weight: 700;
	}
</style>
