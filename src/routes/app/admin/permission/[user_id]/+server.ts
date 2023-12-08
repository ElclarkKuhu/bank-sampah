import { error } from '@sveltejs/kit';
import { get_user_by_id } from '$lib/auth.js';
import { client } from '$lib/data.js';

export async function DELETE({ params, locals }) {
	const user_id = locals.user_id;
	const user = await get_user_by_id(user_id);
	if (!user) throw error(401, 'Unauthorized');

	const target_user_id = Number(params.user_id);
	const target_user = await get_user_by_id(target_user_id);
	if (!target_user) throw error(404, 'Not found');

	if (user.permission_id <= target_user.permission_id) throw error(403, 'Forbidden');

	const result = await client.execute({
		sql: 'UPDATE users SET permission_id = 1 WHERE id = ?;',
		args: [target_user_id]
	});

	if (!result.rowsAffected) throw error(500, 'Internal server error');
	return new Response(null, { status: 204 });
}
