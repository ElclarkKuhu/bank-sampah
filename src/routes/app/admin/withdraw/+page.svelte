<script lang="ts">
	import '$styles/button.css';
	import Appbar from '$lib/components/appbar.svelte';

	export let data;

	function format_date(date: string) {
		return new Intl.DateTimeFormat('id-ID', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		}).format(new Date(date));
	}
</script>

<Appbar title="Daftar Tarik" back_href="/app/admin" />

<section class="filter-wrapper">
	<div class="filter container center">
		<a href="/app/admin/withdraw" class="chip" class:active={!data.status_id}>Semua</a>
		<a href="/app/admin/withdraw?status_id=1" class="chip" class:active={data.status_id === 1}>
			Menunggu
		</a>
		<a href="/app/admin/withdraw?status_id=2" class="chip" class:active={data.status_id === 2}>
			Diproses
		</a>
		<a href="/app/admin/withdraw?status_id=3" class="chip" class:active={data.status_id === 3}>
			Selesai
		</a>
		<a href="/app/admin/withdraw?status_id=4" class="chip" class:active={data.status_id === 4}>
			Dibatalkan
		</a>
	</div>
</section>

<section class="withdraws-wrapper">
	<div class="withdraws container center">
		<div class="withdraws-list">
			{#if data.withdraw_requests.length > 0}
				{#each data.withdraw_requests as withdraw}
					<a href={`/app/admin/withdraw/${withdraw.id}`} class="withdraw">
						<div class="withdraw-icon">
							<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
								<path
									d="M480-509.912 333.044-362.956Q318.087-347.999 296-347.999q-22.087 0-37.044-14.957-14.957-14.957-14.957-37.044 0-22.087 14.957-37.044l183.435-183.435q15.957-15.956 37.609-15.956t37.609 15.956l183.435 183.435q14.957 14.957 14.957 37.044 0 22.087-14.957 37.044-14.957 14.957-37.044 14.957-22.087 0-37.044-14.957L480-509.912Z"
								/>
							</svg>
						</div>

						<div class="withdraw-info">
							<div class="text-body-large">
								{withdraw.provider_name}
							</div>
							<div>
								{withdraw.status_id === 3 ? format_date(withdraw.created_at) : withdraw.status_name}
							</div>
						</div>
					</a>
				{/each}
			{:else}
				<div class="no-withdraws">
					<span>Belum ada setoran</span>
				</div>
			{/if}
		</div>
	</div>
</section>

<section class="pages-wrapper">
	<div class="pages container center">
		{#if data.pages.current > 1}
			<a
				href={`/app/admin/withdraw/?page=${data.pages.current - 1}`}
				class="button"
				style="border-radius: 0.5rem;"
			>
				&#60;
			</a>
		{/if}

		{#each { length: data.pages.total } as _, i}
			<a
				href={`/app/admin/withdraw/?page=${i + 1}`}
				class="button"
				style="border-radius: 0.5rem;"
				class:primary={data.pages.current === i + 1}
			>
				{i + 1}
			</a>
		{/each}

		{#if data.pages.current < data.pages.total}
			<a
				href={`/app/admin/withdraw/?page=${data.pages.current + 1}`}
				class="button"
				style="border-radius: 0.5rem;"
			>
				&#62;
			</a>
		{/if}
	</div>
</section>

<style>
	.filter-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 1rem;
	}

	.filter {
		gap: 0.5rem;
		display: flex;

		overflow-x: auto;
	}

	.chip {
		display: inline-block;
		font: unset;
		color: unset;
		text-decoration: none;

		width: max-content;
		padding: 0.5rem 1rem;

		border-radius: 1rem;
		border: 2px solid var(--color-surface-5);
	}

	.chip.active {
		background-color: var(--color-surface-2);
	}

	.withdraws-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 1rem;
	}

	.withdraws-list {
		display: grid;
		gap: 0.5rem;
	}

	.withdraw {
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

	.withdraw:hover {
		background-color: var(--color-surface-3);
	}

	.withdraw-icon {
		display: flex;
		justify-content: center;
		align-items: center;

		font-size: 1.5rem;

		width: 3.5rem;
		height: 3.5rem;
		border-radius: 0.75rem;
		background-color: var(--color-surface-2);
	}

	.no-withdraws {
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
