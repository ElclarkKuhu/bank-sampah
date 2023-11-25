<script lang="ts">
	import '$styles/form.css';
	import '$styles/button.css';
	import Appbar from '$lib/components/appbar.svelte';
	export let data;
</script>

<svelte:head>
	<title>Harga Sampah - Bank Sampah</title>
</svelte:head>

<Appbar title="Harga Sampah" back_href="/app/admin" />

<!-- <section class="new-wrapper">
	<form class="new" method="POST" action="?/new">
		<label for="new_name">Tambah Jenis Sampah</label>
		<div class="input-box right-label" style="padding-right: 0;">
			<input
				class="input"
				type="text"
				name="new_name"
				id="new_name"
				placeholder="Nama Jenis Sampah"
			/>
		</div>
		<div class="input-box right-label" style="padding-right: 0;">
			<input
				class="input"
				type="number"
				inputmode="numeric"
				name="new_price"
				id="new_price"
				placeholder="Harga Sampah"
			/>
		</div>
		<button class="button" style="border-radius: 0.75rem; width: 100%;">Tambahkan</button>
	</form>
</section> -->

<section class="waste-wrapper">
	<div class="waste container center">
		<form id="update" method="POST" action="?/update">
			{#each data.waste_types as waste}
				<label for={waste.id.toString()}>Harga {waste.name}</label>
				<div class="input-box left-label">
					<span>Rp</span>
					<input
						class="input"
						type="number"
						inputmode="numeric"
						name={waste.id.toString()}
						id={waste.id.toString()}
						placeholder={waste.price.toLocaleString('id-ID')}
					/>
				</div>
			{/each}
			<button class="submit button" form="update" type="submit">Simpan</button>
		</form>
	</div>
</section>

<style>
	/* .new-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.new {
		padding: 1rem;
		border-radius: 1rem;
		background-color: var(--color-surface-5);
	} */

	.waste-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.waste {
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
