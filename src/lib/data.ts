import { createClient } from '@libsql/client/web';
import { DATABASE_URL, DATABASE_AUTH_TOKEN } from '$env/static/private';

if (!DATABASE_URL) {
	throw new Error('DATABASE_URL not set');
}

export const client = createClient({
	url: DATABASE_URL,
	authToken: DATABASE_AUTH_TOKEN
});
