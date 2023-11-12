<script lang="ts">
	import '$styles/button.css';
	import { onMount } from 'svelte';

	export let data;

	let location = 'Mengambil lokasi...';

	// const maps_api_key = 'AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8';
	const default_avatar = 'https://avatars.githubusercontent.com/u/56132780?v=4';

	onMount(async () => {
		navigator.geolocation.getCurrentPosition(location_aquired, location_error, {
			enableHighAccuracy: true
		});

		async function location_aquired(position: GeolocationPosition) {
			const { latitude, longitude } = position.coords;

			const url = new URL('https://nominatim.openstreetmap.org/reverse');
			url.searchParams.set('format', 'json');
			url.searchParams.set('lat', latitude.toString());
			url.searchParams.set('lon', longitude.toString());

			const response = await fetch(url.href, {
				headers: {
					'Accept-Language': 'id'
				}
			});

			if (!response.ok) {
				location = 'Lokasi tidak ditemukan';
				return;
			}

			const data = await response.json();
			location = data.display_name;
		}

		function location_error(err: GeolocationPositionError) {
			console.error(err);
			location = 'Lokasi tidak ditemukan';
		}
	});
</script>

<svelte:head>
	<title>Beranda - Bank Sampah</title>

	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
	/>
</svelte:head>

<div class="container center">
	<header>
		<div class="header">
			<div class="left">
				<span class="text-label-medium">Saldo Anda</span>
				<h1 class="text-headline-medium" style="margin: 0;">Rp{data.credits}</h1>
			</div>
			<div class="right">
				<a class="profile" href="/app/profile">
					<img src={data.avatar || default_avatar} alt={`Foto profil ${data.name.split(' ')[0]}`} />
				</a>
			</div>
		</div>
	</header>

	<div class="action-menu-container">
		<div class="action-menu">
			<button class="button location-bar">
				<span class="material-symbols-rounded">location_on</span>
				<span class="location">{location}</span>
			</button>

			<div class="action-buttons">
				<a class="button primary" href="/app/deposit">Setor</a>
				<a class="button" href="/app/withdraw">Tarik</a>
			</div>
		</div>
	</div>

	<div class="history-container">
		<h2 class="text-headline-small" style="padding: 0 0.5rem;">Riwayat</h2>
		<div class="transactions">
			<a href="/app" class="transaction">
				<div class="transaction-icon">
					<span class="material-symbols-rounded">attach_money</span>
				</div>

				<div class="transaction-info">
					<span class="text-body-large" style="display: block;">Penarikan Tunai</span>
					<time
						class="text-body-small"
						datetime={new Date().toISOString()}
						style="opacity: .9; font-weight: 400;"
					>
						{new Intl.DateTimeFormat('id-ID', {
							weekday: 'long',
							day: 'numeric',
							month: 'long',
							year: 'numeric'
						}).format(new Date())}
					</time>
				</div>
			</a>
			<a href="/app" class="transaction">
				<div class="transaction-icon">
					<span class="material-symbols-rounded">arrow_upward</span>
				</div>

				<div class="transaction-info">
					<span class="text-body-large" style="display: block;">Sampah Plastik</span>
					<time
						class="text-body-small"
						datetime={new Date().toISOString()}
						style="opacity: .9; font-weight: 400;"
					>
						{new Intl.DateTimeFormat('id-ID', {
							weekday: 'long',
							day: 'numeric',
							month: 'long',
							year: 'numeric'
						}).format(new Date())}
					</time>
				</div>
			</a>
			<a href="/app" class="transaction">
				<div class="transaction-icon">
					<span class="material-symbols-rounded">arrow_upward</span>
				</div>

				<div class="transaction-info">
					<span class="text-body-large" style="display: block;">Sampah Kertas</span>
					<time
						class="text-body-small"
						datetime={new Date().toISOString()}
						style="opacity: .9; font-weight: 400;"
					>
						{new Intl.DateTimeFormat('id-ID', {
							weekday: 'long',
							day: 'numeric',
							month: 'long',
							year: 'numeric'
						}).format(new Date())}
					</time>
				</div>
			</a>
		</div>
	</div>
</div>

<style>
	.history-container {
		padding: 0 0.5rem;
	}

	header {
		padding: 1rem;
	}

	.transactions {
		display: grid;
		gap: 0.5rem;
	}

	.transaction {
		color: unset;
		text-decoration: none;

		display: flex;
		align-items: center;
		gap: 1rem;
		border-radius: 1rem;
		padding: 0.5rem;
		background-color: var(--color-surface-2);
	}

	.transaction:hover {
		background-color: var(--color-surface-3);
	}

	.transaction-icon {
		display: flex;
		justify-content: center;
		align-items: center;

		font-size: 1.5rem;

		width: 3.5rem;
		height: 3.5rem;
		border-radius: 0.75rem;
		background-color: var(--color-surface-2);
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.profile {
		display: block;
		width: 3.5rem;
		height: 3.5rem;
		border-radius: 50%;
		overflow: hidden;

		padding: 0.25rem;
		background-color: var(--color-surface-5);

		transition: background-color 100ms ease;
	}

	.profile:hover {
		background-color: var(--color-primary-container);
	}

	.profile img {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		object-fit: cover;
	}

	.location-bar {
		padding: 0.625rem 1rem;
		gap: 0.5rem;
		width: 100%;
		margin-bottom: 0.5rem;
	}

	.location {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.action-menu-container {
		padding: 0 0.5rem;
	}

	.action-menu {
		padding: 0.5rem;
		border-radius: 1.75rem;
		background-color: var(--color-surface-5);
	}

	.action-buttons {
		display: grid;
		grid-template-columns: repeat(2, 1fr);

		gap: 0.25rem;
		border-radius: 2.5rem;
	}

	.action-menu a {
		width: 100%;
	}
</style>
