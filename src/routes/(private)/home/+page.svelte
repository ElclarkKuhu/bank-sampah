<script lang="ts">
	import '$styles/button.css';

	let name = 'Elclark';
	let avatar = 'https://avatars.githubusercontent.com/u/56132780?v=4';
	let location = 'Jl. Raya Bogor, Depok, Jawa Barat 16424';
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
				<h1 class="text-headline-medium" style="margin: 0;">Rp100.000</h1>
			</div>
			<div class="right">
				<a class="profile" href="/profile">
					<img src={avatar} alt={`Foto profil ${name}`} />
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
				<a class="button primary" href="/deposit">Setor</a>
				<a class="button" href="/withdraw">Tarik</a>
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
