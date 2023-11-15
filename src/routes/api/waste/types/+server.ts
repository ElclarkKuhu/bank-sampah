import { client } from '$lib/data';

export async function GET() {
	const result = await client.execute('SELECT * FROM waste_types');
	const types = result.rows.map((row) => {
		return {
			id: row.id,
			name: row.name,
			price: row.price
		};
	});

	return new Response(JSON.stringify(types), {
		headers: {
			'content-type': 'application/json',
			'cache-control': 'public, max-age=86400'
		}
	});
}
