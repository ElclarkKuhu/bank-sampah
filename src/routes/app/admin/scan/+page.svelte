<script lang="ts">
	import '$styles/button.css';
	import { onDestroy, onMount } from 'svelte';
	import { goto } from '$app/navigation';

	import Appbar from '$lib/components/appbar.svelte';

	type Camera = {
		id: string;
		label: string;
	};

	let html5QrCode: any;

	onMount(async () => {
		const { Html5Qrcode } = await import('html5-qrcode');

		const config = { fps: 10, qrbox: { width: 250, height: 250 } };

		html5QrCode = new Html5Qrcode('reader');
		html5QrCode.start({ facingMode: 'environment' }, config, on_success, on_error); // Prefer back camera

		async function on_success(decodedText: string, decodedResult: any) {
			console.log(`Scan result: ${decodedText}`, decodedResult);

			try {
				const data = await JSON.parse(decodedText);
				if (data.type === 'deposit') {
					goto(`/app/admin/deposit/${data.id}`);
					html5QrCode.stop();
				} else if (data.type === 'withdraw') {
					goto(`/app/admin/withdraw/${data.id}`);
					html5QrCode.stop();
				} else if (data.type === 'user') {
					goto(`/app/admin/user/${data.id}`);
					html5QrCode.stop();
				}
			} catch (error) {
				// console.warn(error);
			}
		}

		function on_error(error: any) {
			// parse error, ignore it.
		}
	});

	onDestroy(() => {
		html5QrCode.stop();
	});
</script>

<Appbar title="QR Scan" back_href="/app/admin" />

<div id="reader" />
