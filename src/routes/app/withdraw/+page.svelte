<script lang="ts">
	import '$styles/form.css';
	import '$styles/button.css';

	import Header from '$lib/components/appbar.svelte';
	import NoScript from '$lib/components/noScript.svelte';

	// AppData
	export let data;
	export let form;

	let fee = 0;
	let provider_id = 1;

	function on_change_provider() {
		const provider = data.types.find((type) => type.id == provider_id);
		if (provider) fee = provider.fee;
	}
</script>

<svelte:head>
	<title>Tarik Saldo - Bank Sampah</title>
	<meta name="theme-color" content="var(--color-on-primary)" />
</svelte:head>

<Header title="Tarik Saldo" back_href="/app" />

<NoScript />

<section class="form-wrapper">
	<form class="container center" method="POST">
		<label for="provider">Metode Penarikan</label>
		<div class="input-box">
			<select
				class="select"
				name="provider"
				id="provider"
				bind:value={provider_id}
				on:change={on_change_provider}
			>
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

		{#if fee}
			<p style="margin: .5rem;">
				Biaya Admin Rp{fee}
			</p>
		{/if}

		{#if form?.error}
			<p class="text-error">{form.error}</p>
		{/if}

		<button class="button primary" style="width: 100%; border-radius: 0.5rem;">Lanjut</button>
	</form>
</section>

<section class="instruction-wrapper">
	<div class="instruction container center">
		<p style="margin: 0;">Proses penarikan dana akan memakan waktu 1-3 hari kerja.</p>
	</div>
</section>

<style>
	.form-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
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

	.instruction-wrapper {
		padding: 0 0.5rem;
	}

	.instruction {
		padding: 1rem;
		border-radius: 1rem;
		background-color: var(--color-surface-5);
	}
</style>
