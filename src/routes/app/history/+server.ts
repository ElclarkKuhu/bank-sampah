import { get_history } from '$lib/waste.js';

export async function GET({ locals }) {
	if (!locals.user_id) {
		return new Response('Unauthorized', {
			status: 401
		});
	}

	const user_id = locals.user_id;
	const history = await get_history(user_id);

	return new Response(JSON.stringify(history), {
		headers: {
			'content-type': 'application/json'
		}
	});
}
