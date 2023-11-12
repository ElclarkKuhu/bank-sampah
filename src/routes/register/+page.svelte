<script lang="ts">
	import '$styles/button.css';

	import * as validate from '$lib/validation';

	export let form;

	let email = '';
	let name = '';
	let password = '';
	let confirm_password = '';

	let invalid = false;

	function validate_inputs() {
		try {
			if (email) validate.email(email);
			if (name) validate.name(name);
			if (password) validate.password(password);
			if (password && confirm_password) {
				if (password !== confirm_password) {
					throw 'Password tidak sama';
				}
			}

			form = { error: '' };
			invalid = false;
		} catch (error) {
			form = { error };
			invalid = true;
		}
	}
</script>

<svelte:head>
	<title>Bank Sampah - Masuk</title>
	<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#003a03" media="(prefers-color-scheme: dark)" />
</svelte:head>

<main>
	<form method="POST">
		<header>
			<h1 style="margin: 0;">Hallo!</h1>
			<p style="margin: 0;">Silahkan mendaftar untuk memulai</p>
		</header>
		<div class="inputs">
			<input
				type="email"
				name="email"
				placeholder="Email"
				bind:value={email}
				on:change={validate_inputs}
				required
			/>
			<input
				type="text"
				name="name"
				placeholder="Nama"
				bind:value={name}
				on:change={validate_inputs}
				required
			/>
			<input
				type="password"
				name="password"
				placeholder="Password"
				bind:value={password}
				on:change={validate_inputs}
				required
			/>
			<input
				type="password"
				placeholder="Konfirmasi Password"
				bind:value={confirm_password}
				on:change={validate_inputs}
				required
			/>
		</div>
		{#if form?.error}
			<div class="error text-label-medium">
				{form.error}
			</div>
		{/if}
		<div class="buttons">
			<button class="button primary" style="width: 100%;" type="submit" disabled={invalid}>
				Daftar
			</button>
			<a class="button" style="width: 100%;" href="/login">Masuk</a>
		</div>
	</form>
</main>

<style>
	main {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 100%;
		height: 100%;
		padding: 1rem;

		background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' version='1.1' xmlns:xlink='http://www.w3.org/1999/xlink' xmlns:svgjs='http://svgjs.dev/svgjs' width='1920' height='1080' preserveAspectRatio='none' viewBox='0 0 1920 1080'%3e%3cg mask='url(%26quot%3b%23SvgjsMask1048%26quot%3b)' fill='none'%3e%3crect width='1920' height='1080' x='0' y='0' fill='url(%26quot%3b%23SvgjsLinearGradient1049%26quot%3b)'%3e%3c/rect%3e%3cpath d='M0 0L270.18 0L0 421.58z' fill='rgba(255%2c 255%2c 255%2c .1)'%3e%3c/path%3e%3cpath d='M0 421.58L270.18 0L630.48 0L0 520.87z' fill='rgba(255%2c 255%2c 255%2c .075)'%3e%3c/path%3e%3cpath d='M0 520.87L630.48 0L1108.75 0L0 741.04z' fill='rgba(255%2c 255%2c 255%2c .05)'%3e%3c/path%3e%3cpath d='M0 741.04L1108.75 0L1241.48 0L0 921.01z' fill='rgba(255%2c 255%2c 255%2c .025)'%3e%3c/path%3e%3cpath d='M1920 1080L1163.4 1080L1920 1020.44z' fill='rgba(0%2c 0%2c 0%2c .1)'%3e%3c/path%3e%3cpath d='M1920 1020.44L1163.4 1080L1029.88 1080L1920 706.99z' fill='rgba(0%2c 0%2c 0%2c .075)'%3e%3c/path%3e%3cpath d='M1920 706.99L1029.88 1080L675.19 1080L1920 281.64z' fill='rgba(0%2c 0%2c 0%2c .05)'%3e%3c/path%3e%3cpath d='M1920 281.64L675.19 1080L520.94 1080L1920 91.57z' fill='rgba(0%2c 0%2c 0%2c .025)'%3e%3c/path%3e%3c/g%3e%3cdefs%3e%3cmask id='SvgjsMask1048'%3e%3crect width='1920' height='1080' fill='white'%3e%3c/rect%3e%3c/mask%3e%3clinearGradient x1='10.94%25' y1='-19.44%25' x2='89.06%25' y2='119.44%25' gradientUnits='userSpaceOnUse' id='SvgjsLinearGradient1049'%3e%3cstop stop-color='%230e2a47' offset='0'%3e%3c/stop%3e%3cstop stop-color='rgba(118%2c 221%2c 105%2c 1)' offset='1'%3e%3c/stop%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e");
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center center;
	}

	form {
		display: flex;
		flex-direction: column;

		gap: 1rem;
		width: 100%;
		max-width: 24rem;

		padding: 1.5rem;
		border-radius: 2.5rem;

		background-color: var(--color-background);
	}

	header {
		padding: 0 0.25rem;
	}

	.inputs {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	input {
		font: unset;

		width: 100%;
		padding: 0.5rem 1.25rem;

		border: 2px solid var(--color-surface-2);
		border-radius: 2.5rem;

		background-color: var(--color-surface-2);

		transition: border 100ms ease-in-out;
	}

	input:hover {
		border-color: var(--color-surface-5);
		background-color: var(--color-surface-3);
	}

	input:focus {
		outline: none;
		border-color: var(--color-primary);
		background-color: var(--color-surface-3);
	}

	.buttons {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.error {
		text-align: center;
		color: var(--color-error);
	}
</style>
