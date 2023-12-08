<script lang="ts">
	import '$styles/button.css';

	import { enhance } from '$app/forms';
	import type { SubmitFunction } from './$types.js';

	import Appbar from '$lib/components/appbar.svelte';
	import NoScript from '$lib/components/noScript.svelte';
	import Dialog from '$lib/components/dialog.svelte';
	import Item from './item.svelte';

	export let data;
	export let form;

	let dialog: Dialog;
	let add_status = 'idle';

	const submit_new_admin: SubmitFunction = async ({ formData, cancel }) => {
		if (add_status !== 'idle') cancel();
		add_status = 'adding';

		return async ({ result, update }) => {
			if (result.type === 'success') {
				add_status = 'success';
				update();

				setTimeout(() => {
					add_status = 'idle';
				}, 2000);
			} else {
				add_status = 'error';
				update({ reset: false });

				setTimeout(() => {
					add_status = 'idle';
				}, 2000);
			}
		};
	};

	async function confirm_delete() {
		return await dialog.pop_up();
	}

	async function delete_admin(id: number) {
		try {
			const res = await fetch(`/app/admin/permission/${id}`, {
				method: 'DELETE'
			});

			return res.ok;
		} catch (error) {
			console.log(error);
			return false;
		}
	}
</script>

<svelte:head>
	<title>Permissions - Bank Sampah</title>
</svelte:head>

<Appbar title="Permissions" back_href="/app/admin" />
<NoScript />
<Dialog
	title="Hapus Admin?"
	subtitle="Apakah Anda yakin ingin menghapus admin ini?"
	bind:this={dialog}
/>

{#if data.user_permission >= 3}
	<section class="add-wrapper">
		<form class="add container center" method="POST" use:enhance={submit_new_admin}>
			<input
				class="add-input"
				type="email"
				name="email"
				disabled={add_status !== 'idle'}
				placeholder="email@example.com"
				required
			/>
			<button
				class="add-button button"
				class:success={add_status === 'success'}
				class:error={add_status === 'error'}
			>
				{#if add_status === 'idle'}
					<svg width="32" height="32" viewBox="0 -960 960 960" fill="currentColor">
						<path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
					</svg>
				{:else if add_status === 'adding'}
					<div class="spinner" />
				{:else if add_status === 'success'}
					<svg width="32" height="32" viewBox="0 -960 960 960" fill="currentColor">
						<path
							d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"
						/>
					</svg>
				{:else if add_status === 'error'}
					<svg width="32" height="32" viewBox="0 -960 960 960" fill="currentColor">
						<path
							d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"
						/>
					</svg>
				{/if}
			</button>
		</form>
	</section>
{/if}

{#if form?.error}
	<section class="error-wrapper">
		<div class="error container center">{form.error}</div>
	</section>
{/if}

<section class="list-wrapper">
	<div class="list container center">
		{#each data.admins as admin}
			<Item
				id={admin.id}
				title={admin.name}
				role={admin.permission}
				subtitle={admin.email}
				disabled={admin.permission_id >= data.user_permission}
				on_delete={confirm_delete}
				on_confirm={delete_admin}
				on_deleted={() => {
					data.admins = data.admins.filter((a) => a.id !== admin.id);
				}}
			/>
		{/each}
	</div>
</section>

<style>
	.add-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.add {
		display: grid;
		grid-template-columns: 1fr max-content;

		gap: 0.25rem;

		padding: 0.25rem;
		border-radius: 0.75rem;

		background-color: var(--color-surface-1);
	}

	.add-input {
		font: unset;
		border: unset;

		width: 100%;
		padding: 0.5rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-2);
	}

	.add-button {
		display: flex;
		padding: 0.5rem;
		border-radius: 0.5rem;
	}

	.add-button.success {
		color: var(--color-on-primary);
		background-color: var(--color-primary);
	}

	.add-button.error {
		color: var(--color-on-error);
		background-color: var(--color-error);
	}

	.error-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.error {
		padding: 0.5rem;
		border-radius: 0.5rem;

		text-align: center;
		font-weight: 500;

		color: var(--color-on-error);
		background-color: var(--color-error);
	}

	.list-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.list {
		display: flex;
		flex-direction: column;

		gap: 0.5rem;
	}

	.spinner {
		width: 32px;
		height: 32px;
		border: 3px solid currentColor;
		border-top-color: transparent;
		border-radius: 50%;
		animation: spin 500ms linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
