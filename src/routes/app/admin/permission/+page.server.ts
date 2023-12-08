import { error, fail } from '@sveltejs/kit';
import { client } from '$lib/data';
import { get_user_by_email, get_user_by_id } from '$lib/auth.js';

export async function load({ locals }) {
	const user_id = locals.user_id;
	const user = await get_user_by_id(user_id);
	if (!user) throw error(401, 'Unauthorized');

	const admins_result = await client.execute(
		'SELECT users.id, permissions.name AS permission, users.name, users.email, users.permission_id FROM users JOIN permissions ON permissions.id = users.permission_id WHERE users.permission_id = 2 OR users.permission_id = 3 ORDER BY users.permission_id DESC;'
	);

	const admins = admins_result.rows as unknown as {
		id: number;
		name: string;
		email: string;
		permission: string;
		permission_id: number;
	}[];

	return {
		admins,
		user_permission: user.permission_id
	};
}

export const actions = {
	default: async ({ locals, request }) => {
		const data = await request.formData();
		const email = data.get('email') as string;

		const user_id = locals.user_id;
		const user = await get_user_by_id(user_id);
		if (!user) return fail(500, { error: 'Internal server error' });

		if (user.permission_id < 3) {
			return fail(403, { error: 'Hanya Super Admin yang dapat menambahkan Admin' });
		}

		const target_user = await get_user_by_email(email);
		if (!target_user) return fail(404, { error: 'Pengguna tidak ditemukan' });

		if (target_user.permission_id > 1) {
			return fail(400, { error: 'Pengguna sudah memiliki hak akses Admin' });
		}

		const result = await client.execute({
			sql: 'UPDATE users SET permission_id = 2 WHERE id = ?;',
			args: [target_user.id]
		});

		if (!result.rowsAffected) return fail(500, { error: 'Internal server error' });

		return {
			id: target_user.id,
			name: target_user.name,
			email: target_user.email,
			permission: 'Admin',
			permission_id: 2
		};
	}
};
