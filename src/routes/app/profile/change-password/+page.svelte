<script lang="ts">
	import '$styles/button.css';
	import Appbar from '$lib/components/appbar.svelte';

	export let form;
</script>

<svelte:head>
	<title>Ganti Password - Bank Sampah</title>
</svelte:head>

<Appbar title="Ganti Password" back_href="/app/profile" />

<section class="form-wrapper">
	<form class="container center" method="POST">
		<div class="inputs">
			<input type="password" name="old" placeholder="Password Lama" required />
			<input type="password" name="new" placeholder="Password Baru" required />
			<input type="password" name="confirm" placeholder="Konfirmasi Password Baru" required />
		</div>
		{#if form?.error}
			<div class="error text-label-medium">
				{form.error}
			</div>
		{/if}
		<div class="buttons">
			<button class="button primary" style="width: 100%;" type="submit">Ganti Password</button>
		</div>
	</form>
</section>

<style>
	.form-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	form {
		display: flex;
		flex-direction: column;

		gap: 0.5rem;
		padding: 0.25rem;
	}

	.inputs {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	input {
		font: unset;

		width: 100%;
		padding: 0.5rem 1.25rem;

		border: 2px solid var(--color-surface-2);
		border-radius: 2.5rem;

		background-color: var(--color-surface-2);

		transition: border 100ms ease-in-out;
	}

	input:hover {
		border-color: var(--color-surface-5);
		background-color: var(--color-surface-3);
	}

	input:focus {
		outline: none;
		border-color: var(--color-primary);
	}

	.buttons {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.error {
		text-align: center;
		color: var(--color-error);
	}
</style>
