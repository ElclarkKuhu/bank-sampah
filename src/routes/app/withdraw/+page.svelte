<script lang="ts">
	import '$styles/form.css';
	import '$styles/button.css';

	import Header from '$lib/components/appbar.svelte';

	// AppData
	export let data;
	export let form;
</script>

<svelte:head>
	<title>Tarik - Bank Sampah</title>
	<meta name="theme-color" content="var(--color-on-primary)" />
</svelte:head>

<Header title="Tarik Tunai" back_href="/app" />

<section class="form-wrapper">
	<form class="container center" method="POST">
		<label for="provider">Metode Penarikan</label>
		<div class="input-box">
			<select class="select" name="provider" id="provider">
				{#each data.types as type}
					<option value={type.id}>{type.name}</option>
				{/each}
			</select>
		</div>

		<label for="credit">Jumlah Penarikan</label>
		<div class="input-box left-label">
			<span>Rp</span>
			<input class="input" type="number" name="credit" id="credit" placeholder="10000" required />
		</div>

		{#if form?.error}
			<p class="text-error">{form.error}</p>
		{/if}

		<button class="button primary" style="width: 100%; border-radius: 0.5rem;">Lanjut</button>
	</form>
</section>

<style>
	.form-wrapper {
		padding: 0 0.5rem;
	}

	label {
		margin-left: 0.5rem;
	}

	.input-box {
		margin-bottom: 0.5rem;
	}

	form {
		padding: 1rem;
		border-radius: 1rem;
		background-color: var(--color-surface-5);
	}

	option {
		font: unset;
		color: unset;
		background-color: var(--color-background);
	}
</style>
