<script lang="ts">
	import '$styles/form.css';
	import '$styles/button.css';
	import Appbar from '$lib/components/appbar.svelte';
	export let data;
</script>

<svelte:head>
	<title>Metode Penarikan - Bank Sampah</title>
</svelte:head>

<Appbar title="Metode Penarikan" back_href="/app/admin" />

<section class="provider-wrapper">
	<div class="provider container center">
		<form id="update" method="POST">
			{#each data.withdraw_providers as provider}
				<label for={provider.id.toString()}>Harga {provider.name}</label>
				<div class="input-box left-label">
					<span>Rp</span>
					<input
						class="input"
						type="number"
						inputmode="numeric"
						name={provider.id.toString()}
						id={provider.id.toString()}
						placeholder={provider.fee.toLocaleString('id-ID')}
					/>
				</div>
			{/each}
			<button class="submit button" form="update" type="submit">Simpan</button>
		</form>
	</div>
</section>

<style>
	.provider-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.provider {
		padding: 1rem;
		border-radius: 1rem;
		background-color: var(--color-surface-5);
	}

	label {
		margin-left: 0.5rem;
	}

	.input-box {
		gap: 0.25rem;
		margin-bottom: 0.5rem;
	}

	.submit {
		width: 100%;
		margin-top: 0.5rem;
		border-radius: 0.5rem;
	}
</style>
