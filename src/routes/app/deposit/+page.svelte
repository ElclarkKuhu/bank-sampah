<script lang="ts">
	import '$styles/button.css';
</script>

<svelte:head>
	<title>Setor - Bank Sampah</title>
	<meta name="theme-color" content="var(--color-on-primary)" />
</svelte:head>

<header>
	<div class="header container center">
		<a href="/app" class="back-button">
			<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
				<path
					d="m344.089-426.999 173.955 173.955q15.957 15.957 15.739 37.609-.217 21.653-16.174 37.609-15.957 14.957-37.609 15.175-21.652.217-37.609-15.74l-264-264q-7.696-7.696-11.609-17.522-3.913-9.826-3.913-20.087t3.913-20.087q3.913-9.826 11.609-17.522l264.565-264.565q15.522-15.522 37.109-15.522 21.587 0 37.544 15.522 15.957 15.956 15.957 37.826t-15.957 37.827l-173.52 173.52h422.129q22.087 0 37.544 15.457 15.456 15.457 15.456 37.544 0 22.087-15.456 37.544-15.457 15.457-37.544 15.457H344.089Z"
				/>
			</svg>
		</a>

		<h1 class="text-title-large" style="margin: 0;">Setor</h1>
	</div>
</header>

<noscript>
	<section class="noscript-wrapper">
		<div class="noscript container center">
			<h3 class="text-headline-small" style="margin: 0; font-weight: 600;">
				JavaScript Tidak Aktif!
			</h3>
			<p style="margin: 0;">
				JavaScript tidak aktif di browser Anda. Silakan aktifkan JavaScript untuk menggunakan
				aplikasi ini.
			</p>
		</div>
	</section>
</noscript>

<section class="instruction-wrapper">
	<div class="instruction container center">
		<h3 class="text-headline-medium" style="margin: 0; font-weight: 600;">Persiapan Dulu!</h3>
		<p style="margin: 0;">
			Sebelum mulai, pastikan sampah organik dan non-organik sudah dipisahkan. Pastikan juga sampah
			non-organik sudah dalam keadaan bersih dan kering.
		</p>
	</div>
</section>

<section class="form-wrapper">
	<form method="POST" />
</section>

<style>
	header {
		padding: 0.5rem;
		margin-bottom: 0.5rem;
	}

	.header {
		gap: 0.75rem;
		display: grid;
		align-items: center;
		grid-template-columns: max-content 1fr;
	}

	.back-button {
		color: unset;
		text-decoration: none;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.625rem;
		border-radius: 2rem;
	}

	.back-button:hover {
		background-color: var(--color-surface-3);
	}

	.instruction-wrapper {
		padding: 0 0.5rem;
	}

	.instruction {
		display: flex;
		flex-direction: column;

		gap: 0.5rem;
		padding: 1rem;
		border-radius: 1rem;
		background-color: var(--color-surface-5);
	}

	.noscript-wrapper {
		padding: 0 0.5rem;
		padding-bottom: 1rem;
	}

	.noscript {
		padding: 1rem;
		border-radius: 1rem;

		color: var(--color-on-error);
		background-color: var(--color-error);
	}
</style>
