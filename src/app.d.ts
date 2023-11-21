// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user_id: number;
			user: User | undefined;
		}
		// interface PageData {}
		// interface Platform {}
	}

	interface User {
		id: number;
		name: string;
		email: string;
		avatar: string | undefined;
		credits: number;
		permission_id: number;
		created_at: string;
		updated_at: string;
		last_access: number;
	}

	interface Session {
		id: number;
		token: string;
		user_id: number;
		permission_id: number;
		expires: number;
		last_used: number;
	}
}

export {};
