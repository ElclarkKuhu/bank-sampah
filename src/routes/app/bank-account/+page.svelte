<script lang="ts">
	import '$styles/form.css';
	import '$styles/button.css';

	import Header from '$lib/components/appbar.svelte';

	// AppData
	export let data;
	export let form;
</script>

<svelte:head>
	<title>Rekening Bank - Bank Sampah</title>
	<meta name="theme-color" content="var(--color-on-primary)" />
</svelte:head>

<Header title="Rekening Bank" back_href="/app" />

<section class="form-wrapper">
	<form class="container center" method="POST" action={data.action}>
		<label for="bank">Bank</label>
		<div class="input-box">
			<select
				class="select"
				name="bank"
				id="bank"
				value={data.bank_code ?? data.banks[0].code}
				required
			>
				{#each data.banks as bank}
					<option value={bank.code}>{bank.name}</option>
				{/each}
			</select>
		</div>

		<label for="name">Atas Nama</label>
		<div class="input-box">
			<input
				class="input"
				type="text"
				name="name"
				id="name"
				placeholder="Nama Lengkap"
				value={data.account_name ?? ''}
				required
			/>
		</div>

		<label for="account">Rekening</label>
		<div class="input-box">
			<input
				class="input"
				type="number"
				name="account"
				id="account"
				placeholder={data.censored_account_number || 'Nomor Rekening'}
			/>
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
