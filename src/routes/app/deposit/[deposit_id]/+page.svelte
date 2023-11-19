<script lang="ts">
	import '$styles/button.css';
	import { page } from '$app/stores';
	import Header from '$lib/components/appbar.svelte';

	// PageData
	export let data;
	const deposit_id = $page.params.deposit_id;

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

	const about = [
		'Mohon antar sampah Anda ke Bank Sampah yang dipilih.',
		'Sampah Anda sedang diproses oleh Bank Sampah. Silahkan tunggu.',
		'Sampah Anda sudah selesai diproses oleh Bank Sampah. Silahkan ambil hasilnya.',
		'Proses setor sampah dibatalkan. Silahkan hubungi Bank Sampah terkait.'
	];
</script>

<svelte:head>
	<title>#{deposit_id} Sampah {data.waste_type_name}</title>
	<meta name="theme-color" content="var(--color-on-primary)" />
</svelte:head>

<Header title="Sampah {data.waste_type_name}" back_href="/app" />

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

{#if data.status_id < 3}
	<section class="location-wrapper">
		<div class="location container center">
			<div class="location-name text-body-large">{data.waste_bank_name}</div>
			<div class="location-address">{data.waste_bank_address}</div>
			<a
				class="button location-button"
				style="width: 100%; border-radius: 0.5rem;"
				href={generate_directions_link(data.waste_bank_place_id)}
				target="_blank"
				rel="noopener noreferrer"
			>
				Petunjuk arah Google Maps
			</a>
		</div>
	</section>
{/if}

<section class="detail-wrapper">
	<div class="detail container center">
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
				{format_date(data.created_at)}
			</span>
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
</style>
