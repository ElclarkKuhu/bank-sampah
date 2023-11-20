import { redirect } from '@sveltejs/kit';

export async function GET() {
	throw redirect(302, '/app/history/1');
}
