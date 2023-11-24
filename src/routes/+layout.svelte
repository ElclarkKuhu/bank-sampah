<script>
	import '../app.css';

	import { fade } from 'svelte/transition';
	import { beforeNavigate, afterNavigate } from '$app/navigation';

	let loading = false;

	beforeNavigate(() => {
		loading = true;
	});

	afterNavigate(() => {
		loading = false;
	});
</script>

{#if loading}
	<div class="loading" out:fade>
		<div class="spinner" />
	</div>
{/if}

<slot />

<style>
	.loading {
		display: flex;
		align-items: center;
		justify-content: center;

		top: 0;
		left: 0;
		z-index: 999;
		position: fixed;

		width: 100%;
		height: 100%;

		pointer-events: none;
		background-color: var(--color-background);
	}

	.spinner {
		width: 50px;
		height: 50px;

		border-radius: 50%;
		border: 0.25rem solid var(--color-primary);
		border-top-color: transparent;

		animation: spin 750ms linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
