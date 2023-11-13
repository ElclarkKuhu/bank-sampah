<script lang="ts">
	import '$styles/button.css';
	import { onMount } from 'svelte';

	export let data;

	let location = 'Dinas Lingkungan Hidup Minahasa';

	// const maps_api_key = 'AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8';
	const default_avatar = 'https://avatars.githubusercontent.com/u/56132780?v=4';

	onMount(async () => {
		// TODO: Get User Selected Location
	});
</script>

<svelte:head>
	<title>Beranda - Bank Sampah</title>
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
			<a class="button location-bar" href="/app/location">
				<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
					<path
						d="M200-826.001h560q22.087 0 37.544 15.456 15.457 15.457 15.457 37.544 0 22.088-15.457 37.544Q782.087-720 760-720H200q-22.087 0-37.544-15.457-15.457-15.456-15.457-37.544 0-22.087 15.457-37.544 15.457-15.456 37.544-15.456Zm0 692.002q-22.087 0-37.544-15.456-15.457-15.457-15.457-37.544v-187h-3.043q-24.652 0-39.479-18.456-14.826-18.457-9.695-42.544l43.391-203.392q4.131-18.522 18.522-30.065Q171.087-680 189.609-680h580.782q18.522 0 32.914 11.544 14.391 11.543 18.522 30.065l43.391 203.392q5.131 24.087-9.695 42.544-14.827 18.456-39.479 18.456h-3.043v187q0 22.087-15.457 37.544-15.457 15.456-37.544 15.456-22.087 0-37.544-15.456-15.457-15.457-15.457-37.544v-187H573.001v187q0 22.087-15.457 37.544-15.457 15.456-37.544 15.456H200ZM253.001-240h213.998v-133.999H253.001V-240Zm-39.696-240h533.39-533.39Zm0 0h533.39l-19.478-93.999H232.783L213.305-480Z"
					/>
				</svg>
				<span class="location-text">{location}</span>
			</a>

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
							d="M480-509.912 333.044-362.956Q318.087-347.999 296-347.999q-22.087 0-37.044-14.957-14.957-14.957-14.957-37.044 0-22.087 14.957-37.044l183.435-183.435q15.957-15.956 37.609-15.956t37.609 15.956l183.435 183.435q14.957 14.957 14.957 37.044 0 22.087-14.957 37.044-14.957 14.957-37.044 14.957-22.087 0-37.044-14.957L480-509.912Z"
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
							d="M480-509.912 333.044-362.956Q318.087-347.999 296-347.999q-22.087 0-37.044-14.957-14.957-14.957-14.957-37.044 0-22.087 14.957-37.044l183.435-183.435q15.957-15.956 37.609-15.956t37.609 15.956l183.435 183.435q14.957 14.957 14.957 37.044 0 22.087-14.957 37.044-14.957 14.957-37.044 14.957-22.087 0-37.044-14.957L480-509.912Z"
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
