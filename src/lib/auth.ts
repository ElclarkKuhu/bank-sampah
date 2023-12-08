/**
 * Authentication
 * Handles authentication for the application
 */

import { client } from './data';

export const SESSION_EXPIRY = 63072000000; // 2 years

export async function generate_session(user_id: number) {
	const token = generate_token(64);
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

export async function invalidate_token(token: string) {
	await client.execute({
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

export async function get_user_by_email(email: string) {
	const result = await client.execute({
		sql: 'SELECT * FROM users WHERE email = ?',
		args: [email]
	});

	if (result.rows.length === 0) return undefined;
	return result.rows[0] as unknown as User;
}

export async function count_users() {
	const result = await client.execute('SELECT COUNT(*) AS user_count FROM users');
	return result.rows[0].user_count as number;
}

export function generate_token(length = 64) {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	const chars_length = chars.length;

	let token = '';
	for (let i = 0; i < length; i++) {
		token += chars.charAt(Math.floor(Math.random() * chars_length));
	}

	return token;
}
