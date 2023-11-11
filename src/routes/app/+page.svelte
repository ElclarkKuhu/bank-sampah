<script lang="ts">
	import '$styles/button.css';
	import { onMount } from 'svelte';

	export let data;

	let location = 'Mengambil lokasi...';
	const default_avatar = 'https://avatars.githubusercontent.com/u/56132780?v=4';

	onMount(async () => {
		navigator.geolocation.getCurrentPosition((pos) => {
			const { latitude, longitude, accuracy } = pos.coords;
			console.log(latitude, longitude, accuracy);
			fetch(
				`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
				{
					headers: {
						'Accept-Language': 'id'
					}
				}
			)
				.then((res) => res.json())
				.then((res) => {
					location = res.display_name;
					console.log(res);
				})
				.catch((err) => {
					console.error(err);
				});
		});
	});
</script>

<link
	rel="stylesheet"
	href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
/>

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
</div>

<style>
	header {
		padding: 1rem;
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
