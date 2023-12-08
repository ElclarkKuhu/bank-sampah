<script lang="ts">
	import { fade } from 'svelte/transition';

	export let title: string;
	export let subtitle: string;
	export let confirm_text: string = 'Ok';
	export let on_confirm: () => void = () => {};
	export let on_cancel: () => void = () => {};

	let open = false;

	export function pop_up() {
		open = true;
		return new Promise<boolean>((resolve) => {
			on_confirm = async () => {
				open = false;
				resolve(true);
			};

			on_cancel = async () => {
				open = false;
				resolve(false);
			};
		});
	}
</script>

{#if open}
	<div class="dialog-wrapper" out:fade={{ duration: 200 }}>
		<div class="dialog-background container center">
			<div class="dialog">
				<div class="title">{title}</div>
				<div class="subtitle">{subtitle}</div>

				<div class="dialog-actions">
					<button class="button" on:click={on_cancel}>Batal</button>
					<button class="button primary" on:click={on_confirm}>
						{confirm_text}
					</button>
				</div>
			</div>
		</div>
	</div>
{/if}

<style>
	.dialog-wrapper {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 1000;

		width: 100%;
		height: 100%;
		padding: 0 0.5rem;

		display: flex;
		align-items: center;
		justify-content: center;

		background-color: rgba(0, 0, 0, 0.5);
	}

	.dialog-background {
		overflow: hidden;
		border-radius: 0.5rem;
		background-color: var(--color-background);

		max-width: 24rem;
		margin: 1rem;
	}

	.dialog {
		width: 100%;
		padding: 1rem;

		background-color: var(--color-surface-1);
	}

	.title {
		margin-bottom: 0.75rem;
		font-size: 1.25rem;
		font-weight: 500;
	}

	.subtitle {
		font-size: 1rem;
		font-weight: 300;
	}

	.dialog-actions {
		display: flex;
		flex-direction: row;
		justify-content: flex-end;

		gap: 0.25rem;
		margin-top: 1rem;
	}
</style>
