<script lang="ts">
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
</script>

<svelte:head>
	<title>Profil - Bank Sampah</title>
</svelte:head>

<Header title="Profil Anda" />

<section class="profile-wrapper">
	<div class="profile container center">
		<div class="profile-avatar-wrapper">
			<img
				class="profile-avatar"
				src={data.avatar || default_avatar.href}
				alt={`Foto profil ${data.name.split(' ')[0]}`}
			/>
		</div>
		<div class="profile-info">
			<div class="profile-name text-body-large">{data.name}</div>
			<div class="profile-email">{data.email}</div>
		</div>
		<div>
			<a class="logout" href="/logout">
				<svg height="24" width="24" fill="currentColor" viewBox="0 -960 960 960">
					<path
						d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z"
					/>
				</svg>
			</a>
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
		<a class="button" href="/logout">
			<div class="button-text text-body-large">Keluar</div>
			<div class="button-subtext">Keluar dari akun Anda.</div>
		</a>
	</div>
</section>

<style>
	.profile-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 0.5rem;
	}

	.profile {
		display: flex;
		align-items: center;

		gap: 0.75rem;
		width: 100%;
		padding: 0.25rem;
		border-radius: 2.75rem;
		background-color: var(--color-surface-3);
	}

	.profile-avatar-wrapper {
		display: flex;
		justify-content: start;

		width: max-content;
		height: max-content;
		padding: 0.25rem;
		border-radius: 2.75rem;
		background-color: var(--color-surface-2);
	}

	.profile-avatar {
		width: 3.5rem;
		height: 3.5rem;
		border-radius: 50%;
		overflow: hidden;
	}

	.profile-info {
		width: 100%;
		overflow: hidden;
	}

	.profile-name,
	.profile-email {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.profile-email {
		opacity: 0.9;
	}

	.logout {
		color: unset;
		text-decoration: none;

		display: flex;
		align-items: center;
		justify-content: center;

		padding: 0.75rem;
		margin-right: 0.5rem;
		border-radius: 50%;
	}

	.logout:hover {
		background-color: var(--color-surface-3);
	}

	.buttons-wrapper {
		padding: 0 0.5rem;
		margin-bottom: 1rem;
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
