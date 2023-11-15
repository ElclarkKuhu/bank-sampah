import { client } from '$lib/data';

export async function GET() {
	const result = await client.execute('SELECT * FROM waste_banks');
	const locations = result.rows.map((row) => {
		return {
			id: row.id,
			name: row.name,
			phone: row.phone,
			address: row.address,
			place_id: row.place_id,
			latitude: row.latitude,
			longitude: row.longitude
		};
	});

	return new Response(JSON.stringify(locations), {
		headers: {
			'content-type': 'application/json',
			'cache-control': 'public, max-age=86400'
		}
	});
}
