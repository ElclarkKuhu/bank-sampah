<script lang="ts">
	import '$styles/form.css';
	import '$styles/button.css';

	import Header from '$lib/components/appbar.svelte';

	export let data;
	export let form;
</script>

<svelte:head>
	<title>Setor - Bank Sampah</title>
</svelte:head>

<Header title="Setor" />

<section class="instruction-wrapper">
	<div class="instruction container center">
		<h3 class="text-headline-medium" style="margin: 0 0 0.25rem 0; font-weight: 600;">
			Persiapan Dulu!
		</h3>
		<p style="margin: 0;">
			Sebelum mulai, pastikan sampah organik dan non-organik sudah dipisahkan. Pastikan juga sampah
			non-organik sudah dalam keadaan bersih dan kering.
		</p>
	</div>
</section>

<section class="form-wrapper">
	<form class="container center" method="POST">
		<label for="type">Jenis Sampah</label>
		<div class="input-box">
			<select class="select" name="type" id="type">
				{#each data.types as type}
					<option value={type.id}>{type.name}</option>
				{/each}
			</select>
		</div>

		<label for="weight">Berat Sampah</label>
		<div class="input-box right-label">
			<input
				id="weight"
				name="weight"
				type="number"
				class="input"
				inputmode="numeric"
				min="0"
				max={data.max_weight}
				placeholder="Berat Sampah"
				required
			/>
			<span>Kg</span>
		</div>

		<label for="bank">Lokasi Drop Off</label>
		<div class="input-box">
			<select class="select" name="bank" id="bank">
				{#each data.banks as bank}
					<option value={bank.id}>{bank.name}</option>
				{/each}
			</select>
		</div>

		{#if form?.error}
			<p class="text-error" style="margin: 0.75rem 0; text-align: center;">{form.error}</p>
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

	.instruction-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 0.5rem;
	}

	.instruction {
		padding: 1rem;
		border-radius: 1rem;
		background-color: var(--color-surface-5);
	}
</style>
