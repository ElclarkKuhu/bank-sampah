<script lang="ts">
	import '$styles/form.css';
	import '$styles/button.css';

	import Header from '$lib/components/appbar.svelte';
	import { withdraw_status } from '$lib/lists/status';

	// AppData
	export let data;

	function format_date(date: string) {
		return new Intl.DateTimeFormat('id-ID', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		}).format(new Date(date));
	}
</script>

<svelte:head>
	<title>Riwayat - Bank Sampah</title>
</svelte:head>

<Header title="Riwayat" />

<section class="histories-wrapper">
	<div class="histories container center">
		<h2 class="text-headline-small" style="margin: 0 0 0.5rem 0.5rem;">Setoran</h2>
		<div class="histories-list">
			{#if data.deposit_requests.length > 0}
				{#each data.deposit_requests as deposit}
					<a href={`/app/deposit/${deposit.id}`} class="history">
						<div class="history-icon">
							<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
								<path
									d="M480-509.912 333.044-362.956Q318.087-347.999 296-347.999q-22.087 0-37.044-14.957-14.957-14.957-14.957-37.044 0-22.087 14.957-37.044l183.435-183.435q15.957-15.956 37.609-15.956t37.609 15.956l183.435 183.435q14.957 14.957 14.957 37.044 0 22.087-14.957 37.044-14.957 14.957-37.044 14.957-22.087 0-37.044-14.957L480-509.912Z"
								/>
							</svg>
						</div>

						<div class="history-info">
							<div class="text-body-large">
								Setor {deposit.waste_type_name}
							</div>
							<div>
								{deposit.status_id === 3 ? format_date(deposit.created_at) : deposit.status_name}
							</div>
						</div>
					</a>
				{/each}
			{:else}
				<div class="no-history">
					<span>Tidak ada riwayat</span>
				</div>
			{/if}
		</div>
	</div>
</section>

<section class="histories-wrapper">
	<div class="histories container center">
		<h2 class="text-headline-small" style="margin: 0 0 0.5rem 0.5rem;">Penarikan</h2>
		<div class="histories-list">
			{#if data.withdraw_requests.length > 0}
				{#each data.withdraw_requests as withdraw}
					<a href={`/app/withdraw/${withdraw.id}`} class="history">
						<div class="history-icon">
							<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
								<path
									d="M481.478-116.413q-17.717 0-29.815-11.978-12.098-11.979-12.098-29.696v-45.043q-45.717-10.24-80.076-35.837-34.359-25.598-55.598-70.837-7.478-15.435-.141-32.37 7.337-16.935 25.772-24.174 15.195-6.478 31.272.62 16.076 7.098 25.51 23.532 16.761 28.566 42.044 43.229 25.282 14.663 61.13 14.663 40.283 0 67.228-17.424 26.946-17.424 26.946-54.272 0-33.326-22.239-53.706-22.239-20.381-101.761-45.664-85.043-26.521-117.522-65.097-32.478-38.576-32.478-93.533 0-64.043 41.402-101.239t88.511-43.631v-43.043q0-17.717 12.098-29.696 12.098-11.978 29.815-11.978 17.957 0 29.816 11.978 11.858 11.979 11.858 29.696v43.043q38 6.718 66.359 25.218 28.359 18.5 46.837 45.978 9.956 14.196 3.739 31.75-6.217 17.554-24.891 25.272-14.479 6.239-30.435.619-15.957-5.619-31.348-20.576-12.522-13.043-29.543-20.065-17.022-7.022-41.587-7.022-42.326 0-63.772 18.066-21.446 18.065-21.446 44.913 0 31.326 28.207 49.608 28.206 18.283 103.163 39.761 69.956 20.478 106.293 64.576Q671.065-416.674 671.065-358q0 71.957-42.478 109.674-42.478 37.717-105.435 47.196v43.043q0 17.717-11.978 29.696-11.978 11.978-29.696 11.978Z"
								/>
							</svg>
						</div>

						<div class="history-info">
							<div class="text-body-large">{withdraw.provider_name}</div>
							<div>
								{withdraw.status_id === 3
									? format_date(withdraw.created_at)
									: withdraw_status[withdraw.provider_id][withdraw.status_id - 1].name}
							</div>
						</div>
					</a>
				{/each}
			{:else}
				<div class="no-history">
					<span>Belum ada riwayat</span>
				</div>
			{/if}
		</div>
	</div>
</section>

<section class="pages-wrapper">
	<div class="pages container center">
		{#if data.page > 1}
			<a href={`/app/history/${data.page - 1}`} class="button" style="border-radius: 0.5rem;">
				&#60;
			</a>
		{/if}

		{#each { length: data.total_pages } as _, i}
			<a
				href={`/app/history/${i + 1}`}
				class="button"
				style="border-radius: 0.5rem;"
				class:primary={data.page === i + 1}
			>
				{i + 1}
			</a>
		{/each}

		{#if data.page < data.total_pages}
			<a href={`/app/history/${data.page + 1}`} class="button" style="border-radius: 0.5rem;">
				&#62;
			</a>
		{/if}
	</div>
</section>

<style>
	.histories-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 1rem;
	}

	.histories-list {
		display: grid;
		gap: 0.5rem;
	}

	.history {
		color: unset;
		text-decoration: none;

		display: grid;
		align-items: center;
		grid-template-columns: max-content 1fr;

		gap: 1rem;
		padding: 0.5rem;
		align-items: center;
		border-radius: 1rem;
		background-color: var(--color-surface-2);
	}

	.history:hover {
		background-color: var(--color-surface-3);
	}

	.history-icon {
		display: flex;
		justify-content: center;
		align-items: center;

		font-size: 1.5rem;

		width: 3.5rem;
		height: 3.5rem;
		border-radius: 0.75rem;
		background-color: var(--color-surface-2);
	}

	.no-history {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 100%;
		height: 100%;
		padding: 1rem;
		border-radius: 1rem;
		background-color: var(--color-surface-1);
	}

	.pages-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 1rem;
	}

	.pages {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}
</style>
