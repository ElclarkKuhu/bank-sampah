/**
 * Authentication
 * Handles authentication for the application
 */

import { client } from './data';

const SESSION_EXPIRY = 63072000000; // 2 years
const CACHE_LIFETIME = 86400000; // 24 hours

const SESSION_CACHE: { [key: string]: any } = {};
const USER_CACHE: { [key: number]: any } = {};

export async function login(email: string, password: string) {
	const result = await client.execute({
		sql: 'SELECT * FROM users WHERE email = ? AND password = ?',
		args: [email, password]
	});

	if (result.rows) {
		if (result.rows.length !== 0) {
			const user_id = result.rows[0].id as number;
			const user_permission = result.rows[0].permission_id as number;
			const session = await generate_session(user_id, user_permission);

			return {
				session,
				user: {
					id: result.rows[0].id as number,
					name: result.rows[0].name as string,
					email: result.rows[0].email as string,
					avatar: result.rows[0].avatar as string | undefined,
					permission_id: result.rows[0].permission_id as number,
					created_at: result.rows[0].created_at as string,
					updated_at: result.rows[0].updated_at as string
				}
			};
		}
	}

	return undefined;
}

export async function register(email: string, name: string, password: string) {
	const result = await client
		.execute({
			sql: 'INSERT INTO users (email, name, password) VALUES (?, ?, ?)',
			args: [email, name, password]
		})
		.catch((error: any) => {
			if (error.code === 'SQLITE_CONSTRAINT') {
				throw new Error('Email telah terdaftar');
			} else {
				throw error;
			}
		});

	const id = result.lastInsertRowid as number | undefined;
	if (!id) throw new Error('Gagal membuat akun');

	const user = {
		id,
		name,
		email,
		avatar: undefined,
		permission_id: 1,
		created_at: Date.now().toString(),
		updated_at: Date.now().toString()
	};

	const session = await generate_session(user.id, user.permission_id);

	return {
		session,
		user
	};
}

export async function logout(token: string) {
	invalidate_token(token);
}

async function generate_session(user_id: number, user_permission: number) {
	const token = generate_token(64);

	const result = await client.execute({
		sql: 'INSERT INTO sessions (user_id, token, permission_id) VALUES (?, ?, ?)',
		args: [user_id, token, user_permission]
	});

	return {
		id: result.lastInsertRowid as number | undefined,
		token,
		user_id,
		expires: Date.now() + SESSION_EXPIRY
	};
}

export async function validate_token(token: string) {
	if (SESSION_CACHE[token]) {
		const session = SESSION_CACHE[token];

		if (session.expires > Date.now()) {
			session.last_used = Date.now();
			return session;
		} else {
			invalidate_token(token);
		}
	}

	const result = await client.execute({
		sql: 'SELECT * FROM sessions WHERE token = ?',
		args: [token]
	});

	if (result.rows) {
		if (result.rows.length !== 0) {
			const user_id = result.rows[0].user_id as number;
			const created_at = result.rows[0].created_at as string;

			const token_expiry = new Date(created_at);
			const current_time = new Date();

			if (current_time.getTime() - token_expiry.getTime() < SESSION_EXPIRY) {
				const session = {
					id: result.rows[0].id as number,
					user_id,
					permission_id: result.rows[0].permission_id as number,
					expires: Date.now() + SESSION_EXPIRY,
					last_used: Date.now()
				};

				SESSION_CACHE[token] = session;

				return session;
			} else {
				invalidate_token(token);
			}
		}
	}

	return undefined;
}

function invalidate_token(token: string) {
	client.execute({
		sql: 'DELETE FROM sessions WHERE token = ?',
		args: [token]
	});

	delete SESSION_CACHE[token];
}

export async function get_user_by_token(token: string) {
	const session = await validate_token(token);

	if (session) {
		return get_user_by_id(session.user_id);
	}

	return undefined;
}

export async function get_user_by_id(id: number) {
	if (USER_CACHE[id]) {
		const user = USER_CACHE[id];

		if (user.last_access > Date.now() - CACHE_LIFETIME) {
			return user;
		}
	}

	const result = await client.execute({
		sql: 'SELECT * FROM users WHERE id = ?',
		args: [id]
	});

	if (result.rows) {
		if (result.rows.length !== 0) {
			const user = {
				id: result.rows[0].id as number,
				name: result.rows[0].name as string,
				email: result.rows[0].email as string,
				avatar: result.rows[0].avatar as string,
				credits: result.rows[0].credits as number,
				permission_id: result.rows[0].permission_id as number,
				created_at: result.rows[0].created_at as string,
				updated_at: result.rows[0].updated_at as string,
				last_access: Date.now()
			};

			USER_CACHE[id] = user;

			return user;
		}
	}

	return undefined;
}

export async function get_user_bank_account(id: number) {
	const result = await client.execute({
		sql: 'SELECT * FROM user_bank_accounts WHERE user_id = ?',
		args: [id]
	});

	if (result.rows) {
		if (result.rows.length !== 0) {
			return {
				id: result.rows[0].id as number,
				user_id: result.rows[0].user_id as number,
				bank_name: result.rows[0].bank_name as string,
				bank_number: result.rows[0].bank_number as string,
				account_name: result.rows[0].bank_account_name as string,
				account_number: result.rows[0].bank_account_number as string,
				created_at: result.rows[0].created_at as string
			};
		}
	}

	return undefined;
}

function generate_token(length = 64) {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	const charsLength = chars.length;
	let result = '';

	for (let i = 0; i < length; i++) {
		result += chars.charAt(Math.floor(Math.random() * charsLength));
	}

	return result;
}

setInterval(() => {
	const now = Date.now();

	for (const token in SESSION_CACHE) {
		if (
			SESSION_CACHE[token].expires < now ||
			SESSION_CACHE[token].last_used < now - CACHE_LIFETIME
		) {
			delete SESSION_CACHE[token];
		}
	}

	for (const id in USER_CACHE) {
		if (USER_CACHE[id].last_access < now - CACHE_LIFETIME) {
			delete USER_CACHE[id];
		}
	}
}, 1000 * 60 * 60); // 1 hour
