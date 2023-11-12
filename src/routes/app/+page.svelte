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
	<meta name="theme-color" content="#fcfdf6" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#1a1c19" media="(prefers-color-scheme: dark)" />
</svelte:head>

<div class="container center">
	<header>
		<div class="header">
			<div class="left">
				<span class="text-label-medium">Saldo</span>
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
				<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
					<path
						d="M480-188q121-106 183.5-199T726-555q0-105-71.5-178.5T480-807q-103 0-174.5 73.5T234-555q0 75 62.5 167.5T480-188Zm0 108q-18 0-35.5-6T412-105q-72-65-125.5-124.5t-88.5-115q-35-55.5-52.5-108T128-555q0-149 103-253.5T480-913q146 0 249 104.5T832-555q0 50-17.5 102.5t-52.5 108q-35 55.5-88.5 115T548-105q-15 13-32.5 19T480-80Zm0-480Zm0 90q37 0 63.5-26.5T570-560q0-37-26.5-63.5T480-650q-37 0-63.5 26.5T390-560q0 37 26.5 63.5T480-470Z"
					/>
				</svg>
				<span class="location-text">{location}</span>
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
					<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
						<path
							d="M481.478-116.413q-17.717 0-29.815-11.978-12.098-11.979-12.098-29.696v-45.043q-45.717-10.24-80.076-35.837-34.359-25.598-55.598-70.837-7.478-15.435-.141-32.37 7.337-16.935 25.772-24.174 15.195-6.478 31.272.62 16.076 7.098 25.51 23.532 16.761 28.566 42.044 43.229 25.282 14.663 61.13 14.663 40.283 0 67.228-17.424 26.946-17.424 26.946-54.272 0-33.326-22.239-53.706-22.239-20.381-101.761-45.664-85.043-26.521-117.522-65.097-32.478-38.576-32.478-93.533 0-64.043 41.402-101.239t88.511-43.631v-43.043q0-17.717 12.098-29.696 12.098-11.978 29.815-11.978 17.957 0 29.816 11.978 11.858 11.979 11.858 29.696v43.043q38 6.718 66.359 25.218 28.359 18.5 46.837 45.978 9.956 14.196 3.739 31.75-6.217 17.554-24.891 25.272-14.479 6.239-30.435.619-15.957-5.619-31.348-20.576-12.522-13.043-29.543-20.065-17.022-7.022-41.587-7.022-42.326 0-63.772 18.066-21.446 18.065-21.446 44.913 0 31.326 28.207 49.608 28.206 18.283 103.163 39.761 69.956 20.478 106.293 64.576Q671.065-416.674 671.065-358q0 71.957-42.478 109.674-42.478 37.717-105.435 47.196v43.043q0 17.717-11.978 29.696-11.978 11.978-29.696 11.978Z"
						/>
					</svg>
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
					<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
						<path
							d="M426.999-615.911 253.044-441.956q-15.957 15.957-37.609 15.739-21.653-.217-37.609-16.174-14.957-15.957-15.175-37.609-.217-21.652 15.74-37.609l264-264q7.696-7.696 17.522-11.609 9.826-3.913 20.087-3.913t20.087 3.913q9.826 3.913 17.522 11.609l264.565 264.565q15.522 15.522 15.522 37.109 0 21.587-15.522 37.544-15.956 15.957-37.826 15.957t-37.827-15.957l-173.52-173.52v422.129q0 22.087-15.457 37.544-15.457 15.456-37.544 15.456-22.087 0-37.544-15.456-15.457-15.457-15.457-37.544v-422.129Z"
						/>
					</svg>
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
					<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
						<path
							d="M426.999-615.911 253.044-441.956q-15.957 15.957-37.609 15.739-21.653-.217-37.609-16.174-14.957-15.957-15.175-37.609-.217-21.652 15.74-37.609l264-264q7.696-7.696 17.522-11.609 9.826-3.913 20.087-3.913t20.087 3.913q9.826 3.913 17.522 11.609l264.565 264.565q15.522 15.522 15.522 37.109 0 21.587-15.522 37.544-15.956 15.957-37.826 15.957t-37.827-15.957l-173.52-173.52v422.129q0 22.087-15.457 37.544-15.457 15.456-37.544 15.456-22.087 0-37.544-15.456-15.457-15.457-15.457-37.544v-422.129Z"
						/>
					</svg>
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
		display: grid;
		grid-template-columns: max-content 1fr;

		gap: 0.5rem;
		width: 100%;
		padding: 0.625rem 1rem;
		margin-bottom: 0.5rem;
	}

	.location-text {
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
