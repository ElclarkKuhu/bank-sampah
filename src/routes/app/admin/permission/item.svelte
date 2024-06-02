<script lang="ts">
	export let id: number;
	export let role: string | undefined;
	export let title: string;
	export let subtitle: string;
	export let disabled: boolean = false;
	export let on_delete: () => Promise<boolean>;
	export let on_confirm: (id: number) => Promise<boolean>;
	export let on_deleted: () => void = () => {};

	let status = 'idle'; // idle | deleting | success | error
	async function delete_item() {
		if (status !== 'idle') return;

		if (await on_delete()) {
			status = 'deleting';
			const success = await on_confirm(id);

			if (success) {
				status = 'success';

				setTimeout(() => {
					status = 'idle';
					on_deleted();
				}, 1000);
			} else {
				status = 'error';

				setTimeout(() => {
					status = 'idle';
				}, 1000);
			}
		}
	}
</script>

<div class="item">
	<div class="info">
		<div>
			<span class="title">
				{title}
			</span>
			{#if role}
				<span class="role">
					{role}
				</span>
			{/if}
		</div>
		<div class="subtitle">
			{subtitle}
		</div>
	</div>

	<div class="actions">
		<button
			class="icon-button"
			class:success={status === 'success' || status === 'deleting'}
			class:error={status === 'error'}
			{disabled}
			on:click={delete_item}
		>
			{#if status === 'idle'}
				<svg width="24" height="24" viewBox="0 -960 960 960" fill="currentColor">
					<path
						d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
					/>
				</svg>
			{:else if status === 'deleting'}
				<div class="spinner" />
			{:else if status === 'success'}
				<svg width="24" height="24" viewBox="0 -960 960 960" fill="currentColor">
					<path
						d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"
					/>
				</svg>
			{:else if status === 'error'}
				<svg width="24" height="24" viewBox="0 -960 960 960" fill="currentColor">
					<path
						d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"
					/>
				</svg>
			{/if}
		</button>
	</div>
</div>

<style>
	.item {
		display: flex;
		align-items: center;
		justify-content: space-between;

		padding: 0.5rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-1);
	}

	.title {
		font-weight: 500;
	}

	.role {
		opacity: 0.75;
		font-size: 0.75rem;
		text-transform: uppercase;

		border-radius: 0.25rem;
		padding: 0.1rem 0.25rem;

		background-color: var(--color-surface-5);
	}

	.icon-button {
		font: unset;
		color: unset;
		border: unset;

		display: flex;
		align-items: center;
		justify-content: center;

		padding: 0.5rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-1);

		transition: background-color 200ms, color 200ms;
	}

	.icon-button:enabled:hover {
		color: var(--color-on-error);
		background-color: var(--color-error);
	}

	.icon-button:disabled {
		opacity: 0.5;
		background-color: var(--color-surface-2);
	}

	.icon-button.success {
		color: var(--color-on-primary);
		background-color: var(--color-primary);
	}

	.icon-button.error {
		color: var(--color-on-error);
		background-color: var(--color-error);
	}

	.spinner {
		width: 24px;
		height: 24px;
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
