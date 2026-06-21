<script lang="ts">
	import { onMount } from 'svelte';
	import '$styles/button.css';
	import { page } from '$app/stores';
	import Header from '$lib/components/appbar.svelte';

	// PageData
	export let data;
	const deposit_id = $page.params.deposit_id;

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

	const about = [
		'Nasabah sedang menuju ke Bank Sampah yang dipilih. Jika nasabah sudah sampai, silahkan klik tombol "Proses".',
		'Silahkan pastikan Sampah sesuai dengan jenis yang dipilih dan beratnya sesuai dengan yang tertera.',
		'Proses transaksi telah selesai.',
		'Proses transaksi sampah telah dibatalkan oleh nasabah atau bank sampah.'
	];
</script>

<svelte:head>
	<title>#{deposit_id} Sampah {data.waste_type_name}</title>
</svelte:head>

<Header title="Sampah {data.waste_type_name}" back_href="/app/admin/deposit?status_id=1" />

<section class="status-wrapper">
	<div class="status container center">
		<h3 class="text-headline-small" style="margin: 0 0 0.25rem 0;">
			{data.status_name}
		</h3>
		<p style="margin: 0;">
			{about[data.status_id - 1]}
		</p>
	</div>
</section>

<section class="action-wrapper">
	<div class="action container center" class:one={data.status_id === 3 || data.status_id === 4}>
		{#if data.status_id === 1}
			<a
				class="button primary"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/deposit/' + deposit_id + '/2'}>Proses</a
			>
			<a
				class="button"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/deposit/' + deposit_id + '/4'}>Tolak</a
			>
		{:else if data.status_id === 2}
			<a
				class="button primary"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/deposit/' + deposit_id + '/3'}
			>
				Selesai
			</a>
			<a
				class="button"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/deposit/' + deposit_id + '/4'}>Tolak</a
			>
		{:else if data.status_id === 3}
			<a
				class="button"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/deposit/' + deposit_id + '/4'}
			>
				Kembalikan Sampah
			</a>
			<span class="text-body-small" style="text-align: center; opacity: 0.8;">
				Saldo Nasabah akan dikurangi sesuai dengan berat sampah yang disetorkan. dan status
				transaksi akan berubah menjadi <span class="bold">Dibatalkan</span>.
			</span>
		{:else if data.status_id === 4}
			<a
				class="button"
				style="width: 100%; border-radius: 0.5rem;"
				href={'/app/admin/deposit/' + deposit_id + '/3'}
			>
				Selesaikan
			</a>
			<span class="text-body-small" style="text-align: center; opacity: 0.8;">
				Saldo Nasabah akan bertambah sesuai dengan berat sampah yang disetorkan. dan status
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
			<span class="title">Status Transaksi</span>
			<span class="value">{data.status_name}</span>
		</div>
		<div class="row">
			<span class="title">Tanggal Transaksi</span>
			<span class="value">
				{#if mounted}
					{format_date(data.created_at)}
				{/if}
			</span>
		</div>

		<div class="separator" />

		<div class="row">
			<span class="title">Bank Sampah</span>
			<span class="value">{data.waste_bank_name}</span>
		</div>

		<div class="separator" />

		<div class="row">
			<span class="title">Berat Sampah</span>
			<span class="value">{data.weight} Kg</span>
		</div>
		<div class="row">
			<span class="title">Jenis Sampah</span>
			<span class="value">{data.waste_type_name}</span>
		</div>

		<div class="separator" />

		<div class="row" style="font-weight: 600;">
			<span class="title">Harga {data.waste_type_name}</span>
			<span class="value">Rp{data.price.toLocaleString('id-ID')}/Kg</span>
		</div>

		<div class="separator" />

		<div class="row" style="font-weight: 600;">
			<span>Total Harga</span>
			<span>Rp{(data.price * data.weight).toLocaleString('id-ID')}</span>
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
		font-weight: 600;
	}
</style>
