<script lang="ts">
	import '$styles/button.css';
	import Appbar from '$lib/components/appbar.svelte';
	export let data;
</script>

<svelte:head>
	<title>Admin - Bank Sampah</title>
</svelte:head>

<Appbar title="Admin" back_href="/app/profile" />

<section class="stats-wrapper">
	<div class="stats container center">
		<div class="stats-list">
			<div class="stat">
				<div class="stat-count text-headline-medium">{data.user_count}</div>
				<div class="stat-unit">Pengguna</div>
			</div>
			<div class="stat">
				<div class="stat-count text-headline-medium">{data.deposit_count}</div>
				<div class="stat-unit">Setoran</div>
			</div>
			<div class="stat">
				<div class="stat-count text-headline-medium">{data.withdraw_count}</div>
				<div class="stat-unit">Penarikan</div>
			</div>
		</div>
	</div>
</section>

<section class="buttons-wrapper">
	<div class="buttons container center">
		<a class="button" href="/app/admin/scan">
			<div class="button-text text-body-large">Pindai Kode QR</div>
			<div class="button-subtext">Pindai kode QR nasabah.</div>
		</a>

		<!-- <a class="button" href="/app/admin/user">
			<div class="button-text text-body-large">Pengguna</div>
			<div class="button-subtext">Kelola pengguna yang terdaftar.</div>
		</a> -->

		<a class="button" href="/app/admin/permission">
			<div class="button-text text-body-large">Hak Akses</div>
			<div class="button-subtext">Kelola hak akses pengguna.</div>
		</a>
		<a class="button" href="/app/admin/deposit?status_id=1">
			<div class="button-text text-body-large">Setoran Sampah</div>
			<div class="button-subtext">Kelola setoran sampah yang masuk.</div>
		</a>
		<a class="button" href="/app/admin/withdraw?status_id=1">
			<div class="button-text text-body-large">Penarikan Saldo</div>
			<div class="button-subtext">Kelola penarikan saldo yang masuk.</div>
		</a>
		<a class="button" href="/app/admin/waste">
			<div class="button-text text-body-large">Harga Sampah</div>
			<div class="button-subtext">Kelola harga sampah yang terdaftar.</div>
		</a>
		<a class="button" href="/app/admin/provider">
			<div class="button-text text-body-large">Metode Penarikan</div>
			<div class="button-subtext">Kelola biaya admin metode penarikan.</div>
		</a>
	</div>
</section>

<style>
	.stats-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.stats {
		display: flex;
		align-items: center;
		justify-content: space-between;

		padding: 0.5rem;
		border-radius: 1rem;

		background-color: var(--color-surface-1);
	}

	.stats-list {
		display: flex;
		align-items: center;
		justify-content: space-between;

		gap: 0.5rem;
		width: 100%;
		overflow-x: auto;
		border-radius: 0.5rem;
	}

	.stat {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		width: 100%;
		min-width: 12rem;
		padding: 0.5rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-4);
	}

	.buttons-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 1rem;
	}

	.buttons {
		display: flex;
		flex-direction: column;

		gap: 0.5rem;
		padding: 0.5rem;
		border-radius: 1rem;

		background-color: var(--color-surface-1);
	}

	.button {
		display: block;
		text-align: left;
		width: 100%;
		border-radius: 0.5rem;
	}

	.button-subtext {
		font-weight: 300;
	}
</style>
