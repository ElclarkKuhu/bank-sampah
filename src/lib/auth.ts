/**
 * Authentication
 * Handles authentication for the application
 */

import { client } from './data';

export const SESSION_EXPIRY = 63072000000; // 2 years

export async function login(email: string, password: string) {
	const result = await client.execute({
		sql: 'SELECT * FROM users WHERE email = ? AND password = ?',
		args: [email, password]
	});

	if (result.rows.length === 0) return undefined;

	const user_id = result.rows[0].id as number;
	const session = await generate_session(user_id);

	if (!session) return undefined;

	return {
		session,
		user: result.rows[0] as unknown as User
	};
}

export async function register(email: string, name: string, password: string) {
	const now = new Date().toISOString();

	const result = await client
		.execute({
			sql: 'INSERT INTO users (email, name, password, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
			args: [email, name, password, now, now]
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

	const user: User = {
		id,
		name,
		email,
		credits: 0,
		avatar: undefined,
		permission_id: 1,
		created_at: now,
		updated_at: now
	};

	const session = await generate_session(user.id);
	if (!session) return undefined;

	return {
		session,
		user
	};
}

export async function logout(token: string) {
	invalidate_token(token);
}

async function generate_session(user_id: number) {
	const token = generate_token('bs', 64);
	const expiry = new Date(Date.now() + SESSION_EXPIRY).toISOString();

	const result = await client.execute({
		sql: 'INSERT INTO sessions (user_id, token, expiry) VALUES (?, ?, ?)',
		args: [user_id, token, expiry]
	});

	if (result.lastInsertRowid === undefined) return undefined;

	return {
		id: result.lastInsertRowid as unknown as number,
		token,
		expiry,
		user_id
	} as Session;
}

export async function validate_token(token: string) {
	const result = await client.execute({
		sql: 'SELECT * FROM sessions WHERE token = ?',
		args: [token]
	});

	if (result.rows.length !== 0) {
		const session = result.rows[0] as unknown as Session;

		const token_expiry = new Date(session.expiry);
		const current_time = new Date();

		if (current_time.getTime() < token_expiry.getTime()) {
			return session;
		} else {
			invalidate_token(token);
		}
	}

	return undefined;
}

function invalidate_token(token: string) {
	client.execute({
		sql: 'DELETE FROM sessions WHERE token = ?',
		args: [token]
	});
}

export async function get_user_by_token(token: string) {
	const session = await validate_token(token);
	if (session) {
		return get_user_by_id(session.user_id);
	}

	return undefined;
}

export async function get_user_by_id(id: number) {
	const result = await client.execute({
		sql: 'SELECT * FROM users WHERE id = ?',
		args: [id]
	});

	if (result.rows.length === 0) return undefined;
	return result.rows[0] as unknown as User;
}

export async function count_users() {
	const result = await client.execute('SELECT COUNT(*) AS user_count FROM users');
	return result.rows[0].user_count as number;
}

function generate_token(prefix: string, length = 64) {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	const charsLength = chars.length;
	let result = prefix + '.';

	const length_left = length - result.length;
	for (let i = 0; i < length_left; i++) {
		result += chars.charAt(Math.floor(Math.random() * charsLength));
	}

	console.log(result.length);

	return result;
}
