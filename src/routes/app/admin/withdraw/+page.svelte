<script lang="ts">
	import '$styles/button.css';
	import { page } from '$app/stores';
	import { withdraw_status } from '$lib/lists/status.js';

	import Appbar from '$lib/components/appbar.svelte';

	export let data;

	function get_page_url(page: number) {
		const url = $page.url;
		url.searchParams.set('page', page.toString());
		return url.pathname + url.search;
	}

	function left_pad(num: number, size: number) {
		let s = num + '';
		while (s.length < size) s = '0' + s;
		return s;
	}
</script>

<svelte:head>
	<title>Daftar Tarik - Bank Sampah</title>
</svelte:head>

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
						<div class="left">
							<div class="text-body-large">
								Tarik Rp{withdraw.amount.toLocaleString('id-ID')}
							</div>
							<div style="font-weight: 300;">
								{withdraw_status[withdraw.provider_id][withdraw.status_id].name}
							</div>
						</div>

						<div class="right">
							<div style="opacity: .75;">
								{`#${left_pad(withdraw.id, 4)}`}
							</div>
							<div>
								Rp{withdraw.amount.toLocaleString('id-ID')}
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
	{#key $page.url}
		<div class="pages container center">
			{#if data.pages.current > 1}
				<a
					href={get_page_url(data.pages.current - 1)}
					class="button"
					style="border-radius: 0.5rem;"
				>
					&#60;
				</a>
			{/if}

			{#if data.pages.total > 1}
				{#each { length: data.pages.total } as _, i}
					<a
						href={get_page_url(i + 1)}
						class="button"
						style="border-radius: 0.5rem;"
						class:primary={data.pages.current === i + 1}
					>
						{i + 1}
					</a>
				{/each}
			{/if}

			{#if data.pages.current < data.pages.total}
				<a
					href={get_page_url(data.pages.current + 1)}
					class="button"
					style="border-radius: 0.5rem;"
				>
					&#62;
				</a>
			{/if}
		</div>
	{/key}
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
		align-items: start;
		grid-template-columns: 1fr max-content;

		padding: 0.5rem 1rem;
		border-radius: 1rem;
		background-color: var(--color-surface-2);
	}

	.withdraw .right {
		text-align: right;
	}

	.withdraw:hover {
		background-color: var(--color-surface-3);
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
