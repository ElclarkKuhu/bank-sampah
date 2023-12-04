<script lang="ts">
	import '../app.css';

	import { beforeNavigate, onNavigate } from '$app/navigation';
	import { fade } from 'svelte/transition';

	onNavigate((navigation) => {
		// @ts-expect-error - This type is not yet in the typescript definitions
		if (document.startViewTransition) {
			return new Promise((resolve) => {
				// @ts-expect-error - This type is not yet in the typescript definitions
				document.startViewTransition(async () => {
					set_loading(100);

					resolve();
					await navigation.complete;
				});
			});
		}
	});

	beforeNavigate(() => {
		set_loading(50);
	});

	let show_loading = false;
	let loading_progress = 0;

	function set_loading(progress: number) {
		console.log(progress);
		show_loading = progress > 0;
		setTimeout(() => {
			loading_progress = progress;

			if (progress === 100) {
				setTimeout(() => {
					show_loading = false;
					loading_progress = 0;
				}, 200);
			}
		}, 10);
	}
</script>

{#if show_loading}
	<div class="loading" out:fade>
		<div class="loading-bar" style:transform="translate(-{100 - loading_progress}%, 0)" />
	</div>
{/if}

<slot />

<style>
	.loading {
		display: flex;

		top: 0;
		left: 0;

		z-index: 999;
		position: fixed;

		width: 100%;
		pointer-events: none;

		view-transition-name: loading;
	}

	.loading-bar {
		width: 100%;
		height: 0.2rem;
		transform: translate(-100%, 0);
		transition: transform 200ms ease;
		background-color: var(--color-primary);
	}
</style>
