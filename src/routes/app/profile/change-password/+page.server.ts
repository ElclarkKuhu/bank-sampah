import { redirect, fail } from '@sveltejs/kit';
import { client } from '$lib/data.js';
import { password as validate } from '$lib/validation.js';

export const actions = {
	default: async ({ locals, request }) => {
		const data = await request.formData();

		const old_password = data.get('old') as string;
		const new_password = data.get('new') as string;
		const confirm_password = data.get('confirm') as string;

		if (!old_password || !new_password || !confirm_password) {
			return fail(400, { error: 'Data tidak lengkap' });
		}

		if (new_password !== confirm_password) {
			return fail(400, { error: 'Password baru dan konfirmasi password tidak sama' });
		}

		if (old_password === new_password) {
			return fail(400, { error: 'Password baru tidak boleh sama dengan password lama' });
		}

		try {
			validate(new_password);
		} catch (error) {
			return fail(400, { error });
		}

		const transaction = await client.transaction();

		try {
			const current_password_result = await transaction.execute({
				sql: 'SELECT password FROM users WHERE id = ?',
				args: [locals.user_id]
			});

			if (current_password_result.rows.length === 0) {
				return fail(500, { error: 'Gagal mengubah password' });
			}

			const current_password = current_password_result.rows[0].password as string;

			if (old_password !== current_password) {
				return fail(400, { error: 'Password lama salah' });
			}

			await transaction.execute({
				sql: 'UPDATE users SET password = ? WHERE id = ?',
				args: [new_password, locals.user_id]
			});

			await transaction.commit();
			throw redirect(302, '/app/profile');
		} catch (error) {
			await transaction.rollback();
			throw error;
		} finally {
			transaction.close();
		}
	}
};
