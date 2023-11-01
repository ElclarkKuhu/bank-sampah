<script>
	import '$styles/button.css';
</script>

<header>
	<div class="header container center">
		<div class="left">
			<a href="/" class="brand">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="48"
					height="48"
					viewBox="0 -960 960 960"
					fill="var(--color-primary)"
				>
					<path
						d="M480-100q-79 0-148-30t-120.5-81.5Q160-263 130-332t-30-148q0-79 30-148t81.5-120.5Q263-800 332-830t148-30v-100l160 160-160 160v-100q-108 0-184 76t-76 184q0 66 30.5 122.5T332-266q16-28 47.5-47.5T452-338q-3-21-8-42t-12-39q-11 9-24 14t-28 5q-33 0-56.5-23.5T300-480v-40q0-17-5.5-32T280-580q50-1 89 9 34 9 62 29.5t29 61.5q0 9-1.5 16.5T453-448q-13-10-26-18t-27-14q17 13 39 40t41 64q20-49 50-96.5t70-87.5q-23 16-44 34t-41 38q-7-11-11-24.5t-4-27.5q0-42 29-71t71-29h40q23 0 38-6t25-14q11-9 17-20 4 67-7 120-9 45-34 82.5T600-440q-15 0-28.5-4T547-455q-7 19-16 50.5T517-337q38 7 67 26t44 45q51-35 81.5-91T740-480h120q0 79-30 148t-81.5 120.5Q697-160 628-130t-148 30Z"
					/>
				</svg>
				<h1 class="brand-text">Bank Sampah</h1>
			</a>
		</div>

		<div class="right">
			<a class="button" href="/login">Masuk</a>
			<span class="min-m">
				<a class="button primary" href="/register">Daftar</a>
			</span>
		</div>
	</div>
</header>

<div class="hero-wrapper">
	<div class="hero container center">
		<p class="hero-text" style="max-width: 50rem; margin: 0 auto;">
			Mengelola <span class="text-primary">Sampah</span> Dengan Bank Sampah Menjadi Lebih
			<span class="text-primary">Mudah</span>
		</p>
		<p>Daftar sekarang dan mulai kelola sampahmu!</p>
		<a class="button primary" href="/register">Daftar Sekarang</a>
	</div>
</div>

<style>
	header {
		padding: 0 1rem;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;

		padding: 1rem 0;
	}

	.header .brand {
		display: flex;
		align-items: center;

		gap: 0.5rem;
		color: unset;
		text-decoration: none;
	}

	.header .brand:hover {
		text-decoration: underline;
	}

	.hero-wrapper {
		padding: 0 1rem;
	}

	.hero {
		text-align: center;
		padding: 2rem 0;
	}

	.hero-text {
		font-family: var(--typescale-headline-medium-font-family-name);
		font-style: var(--typescale-headline-medium-font-family-style);
		font-weight: var(--typescale-headline-medium-font-weight);
		font-size: var(--typescale-headline-medium-font-size);
		letter-spacing: var(--typescale-headline-medium-letter-spacing);
		line-height: var(--typescale-headline-medium-line-height);
		text-transform: var(--typescale-headline-medium-text-transform);
		text-decoration: var(--typescale-headline-medium-text-decoration);
	}

	.brand-text {
		max-width: 7rem;

		font-family: var(--typescale-body-large-font-family-name);
		font-style: var(--typescale-body-large-font-family-style);
		font-weight: var(--typescale-body-large-font-weight);
		font-size: var(--typescale-body-large-font-size);
		letter-spacing: var(--typescale-body-large-letter-spacing);
		line-height: var(--typescale-body-large-line-height);
		text-transform: var(--typescale-body-large-text-transform);
		text-decoration: var(--typescale-body-large-text-decoration);
	}

	@media (min-width: 480px) {
		.hero-text {
			font-family: var(--typescale-headline-large-font-family-name);
			font-style: var(--typescale-headline-large-font-family-style);
			font-weight: var(--typescale-headline-large-font-weight);
			font-size: var(--typescale-headline-large-font-size);
			letter-spacing: var(--typescale-headline-large-letter-spacing);
			line-height: var(--typescale-headline-large-line-height);
			text-transform: var(--typescale-headline-large-text-transform);
			text-decoration: var(--typescale-headline-large-text-decoration);
		}

		.brand-text {
			max-width: unset;

			font-family: var(--typescale-headline-small-font-family-name);
			font-style: var(--typescale-headline-small-font-family-style);
			font-weight: var(--typescale-headline-small-font-weight);
			font-size: var(--typescale-headline-small-font-size);
			letter-spacing: var(--typescale-headline-small-letter-spacing);
			line-height: var(--typescale-headline-small-line-height);
			text-transform: var(--typescale-headline-small-text-transform);
			text-decoration: var(--typescale-headline-small-text-decoration);
		}
	}

	@media (min-width: 768px) {
		.hero-text {
			font-family: var(--typescale-display-small-font-family-name);
			font-style: var(--typescale-display-small-font-family-style);
			font-weight: var(--typescale-display-small-font-weight);
			font-size: var(--typescale-display-small-font-size);
			letter-spacing: var(--typescale-display-small-letter-spacing);
			line-height: var(--typescale-display-small-line-height);
			text-transform: var(--typescale-display-small-text-transform);
			text-decoration: var(--typescale-display-small-text-decoration);
		}
	}

	@media (min-width: 1024px) {
		.hero-text {
			font-family: var(--typescale-display-medium-font-family-name);
			font-style: var(--typescale-display-medium-font-family-style);
			font-weight: var(--typescale-display-medium-font-weight);
			font-size: var(--typescale-display-medium-font-size);
			letter-spacing: var(--typescale-display-medium-letter-spacing);
			line-height: var(--typescale-display-medium-line-height);
			text-transform: var(--typescale-display-medium-text-transform);
			text-decoration: var(--typescale-display-medium-text-decoration);
		}
	}
</style>
