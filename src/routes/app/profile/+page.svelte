<script lang="ts">
	import { onMount } from 'svelte';
	import '$styles/button.css';

	import Header from '$lib/components/appbar.svelte';

	// AppData
	export let data;

	const default_avatar = new URL('https://ui-avatars.com/api/');
	default_avatar.searchParams.set('name', data.name);
	default_avatar.searchParams.set('background', '006e0c');
	default_avatar.searchParams.set('color', 'ffffff');
	default_avatar.searchParams.set('font-size', '0.55');
	default_avatar.searchParams.set('bold', 'true');

	let mounted = false;
	onMount(() => {
		mounted = true;
	});
</script>

<svelte:head>
	<title>Profil - Bank Sampah</title>
</svelte:head>

<Header title="Profil Anda" />

<section class="profile-wrapper">
	<div class="profile container center">
		<div class="profile-avatar">
			<img
				class="profile-avatar-img"
				src={data.avatar || default_avatar.href}
				alt={`Foto profil ${data.name.split(' ')[0]}`}
			/>
		</div>
		<div class="profile-info">
			<div class="profile-name text-body-large">{data.name}</div>
			<div class="profile-email">{data.email}</div>
		</div>
	</div>
</section>

<section class="buttons-wrapper">
	<div class="buttons container center">
		{#if data.is_admin}
			<a class="button" href="/app/admin">
				<div class="button-text text-body-large">Admin</div>
				<div class="button-subtext">Kelola aplikasi Bank Sampah.</div>
			</a>
		{/if}
		<a class="button" href="/app/profile/bank-account">
			<div class="button-text text-body-large">Rekening Bank</div>
			<div class="button-subtext">Kelola rekening bank Anda.</div>
		</a>
		<a class="button" href="/app/profile/change-password">
			<div class="button-text text-body-large">Ganti Password</div>
			<div class="button-subtext">Ganti password akun Anda.</div>
		</a>
		<a class="button" href="/logout">
			<div class="button-text text-body-large">Keluar</div>
			<div class="button-subtext">Keluar dari akun Anda.</div>
		</a>
	</div>
</section>

<div class="text-body-small" style="text-align: center;">
	Terdaftar sejak
	<time datetime={data.joined_at}>
		{#if mounted}
			{Intl.DateTimeFormat('id-ID', {
				year: 'numeric',
				month: 'long',
				day: 'numeric'
			}).format(new Date(data.joined_at.replace(' ', 'T') + 'Z'))}
		{/if}
	</time>
</div>

<style>
	.profile-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.profile {
		display: grid;
		grid-template-columns: max-content 1fr;

		gap: 0.25rem;
		width: 100%;
		padding: 0.25rem;
		border-radius: 0.75rem;

		background-color: var(--color-surface-1);
	}

	.profile-avatar {
		display: flex;
		justify-content: start;
		width: max-content;
		height: max-content;

		padding: 0.25rem;
		border-radius: 0.5rem;

		background-color: var(--color-surface-3);
	}

	.profile-avatar-img {
		width: 3.5rem;
		height: 3.5rem;
		border-radius: 0.25rem;
		overflow: hidden;
	}

	.profile-info {
		display: flex;
		flex-direction: column;
		justify-content: center;

		width: 100%;
		height: 100%;
		overflow: hidden;

		padding: 0.25rem 0.5rem;
		border-radius: 0.5rem;
		background-color: var(--color-surface-3);
	}

	.profile-name,
	.profile-email {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.profile-email {
		line-height: 1.25rem;
		opacity: 0.9;
	}

	.buttons-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.buttons {
		display: flex;
		flex-direction: column;

		gap: 0.5rem;
		padding: 0.25rem;
		border-radius: 0.75rem;
		background-color: var(--color-surface-1);
	}

	.button {
		display: block;
		text-align: left;
		width: 100%;
		border-radius: 0.5rem;
	}
</style>
