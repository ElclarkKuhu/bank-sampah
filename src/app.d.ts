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

	namespace List {
		interface History {
			id: string;
			type: string;
			status: string;
			status_id: number | null;
			provider_id: number | null;
			created_at: string;
			what: string | null;
		}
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
	}

	interface Session {
		id: number;
		token: string;
		expiry: string;
		user_id: number;
	}

	namespace Bank {
		interface Account {
			id: number;
			user_id: number;
			bank_name: string;
			bank_code: string;
			account_name: string;
			account_number: string;
			created_at: string;
		}
	}

	namespace Deposit {
		interface Request {
			id: number;
			price: number;
			weight: number;
			user_id: number;
			user_name: string | undefined;
			user_avatar: string | undefined;
			user_email: string | undefined;
			created_at: string;
			updated_at: string;
			status_id: number;
			status_name: string;
			waste_bank_id: number;
			waste_bank_name: string;
			waste_bank_address: string;
			waste_bank_place_id: string;
			waste_type_id: number;
			waste_type_name: string;
		}

		namespace Waste {
			interface Bank {
				id: number;
				name: string;
				phone: string;
				address: string;
				place_id: string;
				latitude: number;
				longitude: number;
			}

			interface Type {
				id: number;
				name: string;
				price: number;
			}
		}
	}

	namespace Withdraw {
		interface Request {
			id: number;
			fee: number;
			amount: number;
			user_id: number;
			user_name: string | undefined;
			user_avatar: string | undefined;
			user_email: string | undefined;
			user_credits: number | undefined;
			bank_name: string | undefined;
			bank_code: string | undefined;
			account_name: string | undefined;
			account_number: string | undefined;
			status_id: number;
			provider_id: number;
			provider_name: string;
			created_at: string;
			updated_at: string;
		}

		interface Provider {
			id: number;
			fee: number;
			name: string;
			minimum: number;
			require_bank_account: boolean;
		}
	}
}

export {};
