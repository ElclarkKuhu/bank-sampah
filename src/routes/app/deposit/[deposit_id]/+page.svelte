<script lang="ts">
	import '$styles/button.css';
	import { page } from '$app/stores';
	import Header from '$lib/components/appbar.svelte';

	// PageData
	export let data;
	const deposit_id = $page.params.deposit_id;

	// Google Maps Directions Link using place_id
	const directions_link = `https://www.google.com/maps/dir//${encodeURIComponent(
		data.waste_bank_place_id
	)}/`;

	function left_pad(num: number, size: number) {
		let s = num + '';
		while (s.length < size) s = '0' + s;
		return s;
	}

	const about = [
		// Menunggu Sampah
		'Mohon antar sampah Anda ke Bank Sampah yang dipilih.',
		// Dalam Proses
		'Sampah Anda sedang diproses oleh Bank Sampah. Silahkan tunggu.',
		// Selesai
		'Sampah Anda sudah selesai diproses oleh Bank Sampah. Silahkan ambil hasilnya.',
		// Dibatalkan
		'Proses setor sampah dibatalkan. Silahkan hubungi Bank Sampah terkait.'
	];
</script>

<svelte:head>
	<title>#{deposit_id} Sampah {data.waste_type_name}</title>
	<meta name="theme-color" content="var(--color-on-primary)" />
</svelte:head>

<Header title="Sampah {data.waste_type_name}" back_href="/app" />

<section class="detail-wrapper">
	<div class="detail container center">
		<div class="text-body-large">
			{data.waste_type_name}
			{data.weight}Kg
		</div>
		<div style="opacity: .75;">
			#{left_pad(data.id, 4)}
		</div>
	</div>
</section>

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

<section class="location-wrapper">
	<div class="location container center">
		<span class="text-body-large">{data.waste_bank_name}</span>
		<span>{data.waste_bank_address}</span>
		<a
			class="button"
			style="width: 100%; border-radius: 0.5rem;"
			href={directions_link}
			target="_blank"
			rel="noopener noreferrer"
		>
			Petunjuk arah Google Maps
		</a>
	</div>
</section>

<style>
	.detail-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
	}

	.detail {
		display: flex;
		align-items: center;
		justify-content: space-between;

		padding: 1rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-5);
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

	/* TODO: You Know */
	.location {
		display: flex;
		flex-direction: column;

		gap: 0.5rem;
		padding: 1rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-5);
	}
</style>
