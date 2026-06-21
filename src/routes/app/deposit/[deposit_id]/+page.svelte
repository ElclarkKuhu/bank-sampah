<script lang="ts">
	import '$styles/button.css';

	import { onMount } from 'svelte';

	import Header from '$lib/components/appbar.svelte';
	import NoScript from '$lib/components/noScript.svelte';

	export let data;

	let qr_url: string;

	let mounted = false;

	onMount(async () => {
		mounted = true;
		if (data.show_qr) {
			const QRCode = (await import('qrcode')).default;

			const qr_data = JSON.stringify({
				type: 'deposit',
				id: data.id
			});

			qr_url = await QRCode.toDataURL(qr_data, {
				errorCorrectionLevel: 'H',
				width: 512,
				color: {
					light: '#fff',
					dark: '#000'
				},
				margin: 1
			});
		}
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
</script>

<svelte:head>
	<title>#{data.id} Sampah {data.waste.name}</title>
</svelte:head>

<Header title="Sampah {data.waste.name}" />

<section class="status-wrapper">
	<div class="status container center">
		<h3 class="text-headline-small" style="margin: 0 0 0.25rem 0;">
			{data.status.name}
		</h3>
		<p style="margin: 0;">
			{data.status.about}
		</p>
	</div>
</section>

<NoScript />

{#if qr_url}
	<section class="qr-wrapper">
		<div class="qr container center">
			<img src={qr_url} alt="QR Code" class="qr-img" />

			<div class="qr-instruction">
				Tunjukkan QR Code ini ke petugas di Bank sampah untuk melakukan penarikan.
			</div>
		</div>
	</section>
{/if}

{#if data.location}
	<section class="location-wrapper">
		<div class="location container center">
			<div class="location-name text-body-large">{data.location.name}</div>
			<div class="location-address">{data.location.address}</div>
			<a
				class="button location-button"
				style="width: 100%; border-radius: 0.5rem;"
				href={data.location.direction_url}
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
			<span class="value">{data.status.name}</span>
		</div>
		<div class="row">
			<span class="title">Tanggal Transaksi</span>
			<span class="value">
				{#if mounted}
					{format_date(data.date)}
				{/if}
			</span>
		</div>

		<div class="separator" />

		<div class="row">
			<span class="title">Berat Sampah</span>
			<span class="value">{data.waste.weight} Kg</span>
		</div>
		<div class="row">
			<span class="title">Jenis Sampah</span>
			<span class="value">{data.waste.name}</span>
		</div>

		<div class="separator" />

		<div class="row" style="font-weight: 600;">
			<span class="title">Harga {data.waste.name}</span>
			<span class="value">Rp{data.waste.price.toLocaleString('id-ID')}/Kg</span>
		</div>

		<div class="separator" />

		<div class="row" style="font-weight: 600;">
			<span>Total Harga</span>
			<span>Rp{(data.waste.price * data.waste.weight).toLocaleString('id-ID')}</span>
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

	.qr-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
	}

	.qr {
		padding: 1rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-5);
	}

	.qr-img {
		display: block;

		width: 100%;
		max-width: 18rem;
		border-radius: 0.5rem;

		margin: 0 auto;
		margin-bottom: 1rem;
	}

	.qr-instruction {
		text-align: center;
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
