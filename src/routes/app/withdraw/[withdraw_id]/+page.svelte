<script lang="ts">
	import '$styles/button.css';
	import { page } from '$app/stores';
	import Header from '$lib/components/appbar.svelte';

	// PageData
	export let data;
	const withdraw_id = $page.params.withdraw_id;

	const nearest_waste_bank =
		data.locations && data.locations.length > 0 ? data.locations[0] : undefined;

	function generate_directions_link(place_id: string) {
		return `https://www.google.com/maps/dir//${encodeURIComponent(place_id)}/`;
	}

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

	const about_status: { [key: number]: string[] } = {
		1: [
			'Permintaan penarikan saldo sedang menunggu konfirmasi dari admin.',
			'Permintaan penarikan saldo telah diterima. Silahkan datang ke Lokasi dibawah ini untuk menarik saldo Anda.',
			'Permintaan penarikan saldo telah selesai. Saldo telah berhasil ditarik.',
			'Permintaan penarikan saldo telah dibatalkan. Saldo tidak berhasil ditarik.'
		],
		2: [
			'Permintaan penarikan saldo sedang menunggu konfirmasi dari admin.',
			'Permintaan penarikan saldo sedang diproses. Proses penarikan dapat memakan waktu 1-3 hari kerja.',
			'Permintaan penarikan saldo telah selesai. Saldo telah berhasil ditarik.',
			'Permintaan penarikan saldo telah dibatalkan. Saldo tidak berhasil ditarik.'
		]
	};
</script>

<svelte:head>
	<title>#{withdraw_id} Tarik Saldo</title>
	<meta name="theme-color" content="var(--color-on-primary)" />
</svelte:head>

<Header title="Tarik Saldo" back_href="/app" />

<section class="status-wrapper">
	<div class="status container center">
		<h3 class="text-headline-small" style="margin: 0 0 0.25rem 0;">
			{data.withdraw.status_name}
		</h3>
		<p style="margin: 0;">
			{about_status[data.withdraw.provider_id][data.withdraw.status_id - 1]}
		</p>
	</div>
</section>

{#if data.withdraw.provider_id == 1 && nearest_waste_bank && data.withdraw.status_id == 2}
	<section class="location-wrapper">
		<div class="location container center">
			<div class="location-name text-body-large">{nearest_waste_bank.name}</div>
			<div class="location-address">{nearest_waste_bank.address}</div>
			{#if nearest_waste_bank}
				<a
					class="button location-button"
					style="width: 100%; border-radius: 0.5rem;"
					href={generate_directions_link(nearest_waste_bank.place_id)}
					target="_blank"
					rel="noopener noreferrer"
				>
					Petunjuk arah Google Maps
				</a>
			{/if}
		</div>
	</section>
{/if}

<section class="detail-wrapper">
	<div class="detail container center">
		<div class="row">
			<span class="title">Kode Transaksi</span>
			<span class="value">#{left_pad(data.withdraw.id, 4)}</span>
		</div>
		<div class="row">
			<span class="title">Tanggal Penarikan</span>
			<span class="value">
				{format_date(data.withdraw.created_at)}
			</span>
		</div>
		<div class="row">
			<span class="title">Status Penarikan</span>
			<span class="value">{data.withdraw.status_name}</span>
		</div>
		<div class="row">
			<span class="title">Metode Penarikan</span>
			<span class="value">{data.withdraw.provider_name}</span>
		</div>

		<div class="separator" />

		<div class="row">
			<span class="title">Jumlah Penarikan</span>
			<span class="value">Rp{data.withdraw.amount.toLocaleString('id-ID')}</span>
		</div>
		<div class="row">
			<span class="title">Biaya Admin</span>
			<span class="value">Rp{data.withdraw.fee.toLocaleString('id-ID')}</span>
		</div>

		<div class="separator" />

		<div class="row" style="font-weight: 600;">
			<span>Total Penarikan</span>
			<span>
				Rp{(data.withdraw.amount + data.withdraw.fee).toLocaleString('id-ID')}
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

	.location-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
	}

	.location {
		padding: 1rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-5);
	}

	.location-name {
		margin-bottom: 0.25rem;
	}

	.location-address {
		margin-bottom: 0.5rem;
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
