/**
 * Authentication
 * Handles authentication for the application
 */

import { createClient } from '@libsql/client/web';
import { DATABASE_URL, DATABASE_AUTH_TOKEN } from '$env/static/private';

if (!DATABASE_URL) {
	throw new Error('DATABASE_URL not set');
}

const SESSION_EXPIRY = 1000 * 60 * 60 * 24 * 7; // 1 week

const client = createClient({
	url: DATABASE_URL,
	authToken: DATABASE_AUTH_TOKEN
});

export async function login(email: string, password: string) {
	const result = await client.execute({
		sql: 'SELECT * FROM users WHERE email = ? AND password = ?',
		args: [email, password]
	});

	if (result.rows) {
		if (result.rows.length !== 0) {
			const user_id = result.rows[0].id as number;
			const user_permission = result.rows[0].permission as number;
			const session = await generate_session(user_id, user_permission);

			return {
				session,
				user: {
					id: result.rows[0].id as number,
					name: result.rows[0].name as string,
					email: result.rows[0].email as string,
					avatar: result.rows[0].avatar as string | undefined,
					permission: result.rows[0].permission as number,
					created_at: result.rows[0].created_at as string,
					updated_at: result.rows[0].updated_at as string
				}
			};
		}
	}

	return undefined;
}

export async function register(email: string, name: string, password: string) {
	const result = await client.execute({
		sql: 'SELECT * FROM users WHERE email = ?',
		args: [email]
	});

	if (result.rows) {
		if (result.rows.length === 0) {
			const user = await create_user(email, name, password);

			if (user) {
				const session = await generate_session(user.id, user.permission);

				return {
					session,
					user
				};
			}
		}
	}

	return undefined;
}

async function create_user(email: string, name: string, password: string) {
	const result = await client.execute({
		sql: 'INSERT INTO users (email, name, password) VALUES (?, ?, ?)',
		args: [email, name, password]
	});

	const id = result.lastInsertRowid as number | undefined;

	if (id) {
		return {
			id,
			name,
			email,
			avatar: undefined,
			permission: 1,
			created_at: Date.now().toString(),
			updated_at: Date.now().toString()
		};
	}

	return undefined;
}

async function generate_session(user_id: number, user_permission: number) {
	const token = generate_token(64);

	const result = await client.execute({
		sql: 'INSERT INTO sessions (user_id, token, permission) VALUES (?, ?, ?)',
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
				return {
					id: result.rows[0].id as number,
					user_id,
					permission: result.rows[0].permission as number,
					expires: Date.now() + SESSION_EXPIRY
				};
			} else {
				invalidate_token(token);
			}
		}
	}

	return undefined;
}

function invalidate_token(token: string) {
	client.execute({
		sql: 'DELETE FROM tokens WHERE token = ?',
		args: [token]
	});
}

export async function get_user_by_token(token: string) {
	const session = await validate_token(token);

	if (session) {
		const result = await client.execute({
			sql: 'SELECT * FROM users WHERE id = ?',
			args: [session.user_id]
		});

		if (result.rows) {
			if (result.rows.length !== 0) {
				return {
					id: result.rows[0].id as number,
					name: result.rows[0].name as string,
					email: result.rows[0].email as string,
					avatar: result.rows[0].avatar as string,
					permission: result.rows[0].permission as number,
					created_at: result.rows[0].created_at as string,
					updated_at: result.rows[0].updated_at as string
				};
			}
		}
	}

	return undefined;
}

export async function logout(token: string) {
	await client.execute({
		sql: 'DELETE FROM sessions WHERE token = ?',
		args: [token]
	});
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
