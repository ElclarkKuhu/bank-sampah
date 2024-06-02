<script lang="ts">
	import '../app.css';

	import { onNavigate } from '$app/navigation';

	onNavigate((navigation) => {
		// @ts-expect-error - This type is not yet in the typescript definitions
		if (document.startViewTransition) {
			return new Promise((resolve) => {
				// @ts-expect-error - This type is not yet in the typescript definitions
				document.startViewTransition(async () => {
					resolve();
					await navigation.complete;
				});
			});
		}
	});
</script>

<slot />
