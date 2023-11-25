<script lang="ts">
	import { browser } from '$app/environment';
	import { onDestroy, onMount } from 'svelte';

	import Appbar from '$lib/components/appbar.svelte';
	import NoScript from '$lib/components/noScript.svelte';

	let html5QrCode: any;

	onMount(async () => {
		if (browser) {
			const { Html5Qrcode } = await import('html5-qrcode');

			const config = { fps: 10, qrbox: { width: 250, height: 250 } };

			html5QrCode = new Html5Qrcode('reader');
			html5QrCode.start({ facingMode: 'environment' }, config, on_success, on_error); // Prefer back camera

			async function on_success(decodedText: string, decodedResult: any) {
				console.log(`Scan result: ${decodedText}`, decodedResult);

				try {
					const data = await JSON.parse(decodedText);
					if (data.type === 'deposit') {
						window.location.href = `/app/admin/deposit/${data.id}`;
						html5QrCode.stop();
					} else if (data.type === 'withdraw') {
						window.location.href = `/app/admin/withdraw/${data.id}`;
						html5QrCode.stop();
					} else if (data.type === 'user') {
						window.location.href = `/app/admin/user/${data.id}`;
						html5QrCode.stop();
					}
				} catch (error) {
					// console.warn(error);
				}
			}

			function on_error(error: any) {
				// parse error, ignore it.
			}
		}
	});

	onDestroy(() => {
		if (browser) {
			html5QrCode.stop();
		}
	});
</script>

<svelte:head>
	<title>QR Scan - Bank Sampah</title>
</svelte:head>

<Appbar title="QR Scan" back_href="/app/admin" />
<NoScript />

<section class="reader-wrapper">
	<div class="reader container center">
		<div id="reader" />
	</div>
</section>
