import dotenv from 'dotenv';
import { createClient } from '@libsql/client';

dotenv.config();

if (!process.env.DATABASE_URL) {
	throw new Error('DATABASE_URL not set');
}

async function main() {
	console.log('Connecting to database...');
	const client = createClient({
		url: process.env.DATABASE_URL,
		authToken: process.env.DATABASE_AUTH_TOKEN
	});

	console.log('Initializing database...');
	await client.executeMultiple(`
        CREATE TABLE IF NOT EXISTS permissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            permission_name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO permissions (permission_name) VALUES ('User');
        INSERT OR IGNORE INTO permissions (permission_name) VALUES ('Admin');

        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL,
            email varchar(255) NOT NULL UNIQUE,
            avatar TEXT,
            password TEXT NOT NULL,
            credits INTEGER NOT NULL DEFAULT 0,
            permission INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (permission) REFERENCES permissions (id) ON DELETE CASCADE
        );

        INSERT OR IGNORE INTO users (name, email, permission, password) VALUES ('Admin', 'admin@elclark.my.id', 2, 'admin');

        CREATE TABLE IF NOT EXISTS sessions (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            user_id INTEGER NOT NULL,
            token VARCHAR(255) NOT NULL UNIQUE,
            permission INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS waste_banks (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL UNIQUE,
            phone varchar(64) NOT NULL,
            address TEXT NOT NULL,
            place_id TEXT NOT NULL,
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO waste_banks (name, address, phone, place_id, latitude, longitude) VALUES ('Dinas Lingkungan Hidup Minahasa', 'Jl. Timou Tou No. 11A, Kel. Sasaran, Kec. Tondano Utara, 95651', '+62431323688', '8W96+448', 1.3177907, 124.9103391);

        CREATE TABLE IF NOT EXISTS waste_types (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL UNIQUE,
            price INTEGER NOT NULL DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO waste_types (name, price) VALUES ('Plastik', 1000);
	    INSERT OR IGNORE INTO waste_types (name, price) VALUES ('Kertas', 500);
	    INSERT OR IGNORE INTO waste_types (name, price) VALUES ('Logam', 2000);
	    INSERT OR IGNORE INTO waste_types (name, price) VALUES ('Kaca', 1500);
	    INSERT OR IGNORE INTO waste_types (name, price) VALUES ('Kain', 500);
	    INSERT OR IGNORE INTO waste_types (name, price) VALUES ('Karet', 500);

        CREATE TABLE IF NOT EXISTS deposit_requests_status (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            status_name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO deposit_requests_status (status_name) VALUES ('Menunggu Sampah');
        INSERT OR IGNORE INTO deposit_requests_status (status_name) VALUES ('Diproses');
        INSERT OR IGNORE INTO deposit_requests_status (status_name) VALUES ('Selesai');
        INSERT OR IGNORE INTO deposit_requests_status (status_name) VALUES ('Ditolak');

        CREATE TABLE IF NOT EXISTS deposit_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            user_id INTEGER NOT NULL,
            waste_bank_id INTEGER NOT NULL,
            waste_type_id INTEGER NOT NULL,
            price INTEGER NOT NULL,
            weight INTEGER NOT NULL,
            status INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            FOREIGN KEY (waste_bank_id) REFERENCES waste_banks (id) ON DELETE CASCADE,
            FOREIGN KEY (waste_type_id) REFERENCES waste_types (id) ON DELETE CASCADE,
            FOREIGN KEY (status) REFERENCES deposit_requests_status (id)
        );

        CREATE TABLE IF NOT EXISTS withdraw_requests_status (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            status_name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO withdraw_requests_status (status_name) VALUES ('Menunggu Konfirmasi');
        INSERT OR IGNORE INTO withdraw_requests_status (status_name) VALUES ('Diproses');
        INSERT OR IGNORE INTO withdraw_requests_status (status_name) VALUES ('Selesai');
        INSERT OR IGNORE INTO withdraw_requests_status (status_name) VALUES ('Ditolak');

        CREATE TABLE IF NOT EXISTS withdraw_provider (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

	    INSERT OR IGNORE INTO withdraw_provider (name) VALUES ('Transfer Bank');
        INSERT OR IGNORE INTO withdraw_provider (name) VALUES ('Ambil di Tempat');

        CREATE TABLE IF NOT EXISTS withdraw_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            user_id INTEGER NOT NULL,
            amount INTEGER NOT NULL,
            status INTEGER NOT NULL DEFAULT 1,
            provider INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            FOREIGN KEY (status) REFERENCES withdraw_requests_status (id),
            FOREIGN KEY (provider) REFERENCES withdraw_provider (id)
        );
    `);

	console.log('');

	// check if the defaults data is added
	const users_result = await client.execute('SELECT * FROM users');
	console.log('users:');
	console.table(users_result.rows);

	const permissions_result = await client.execute('SELECT * FROM permissions');
	console.log('permissions:');
	console.table(permissions_result.rows);

	const banks_result = await client.execute('SELECT * FROM waste_banks');
	console.log('waste_banks:');
	console.table(banks_result.rows);

	const types_result = await client.execute('SELECT * FROM waste_types');
	console.log('waste_types:');
	console.table(types_result.rows);

	const deposit_requests_result = await client.execute('SELECT * FROM deposit_requests');
	console.log('deposit_requests:');
	console.table(deposit_requests_result.rows);

	const deposit_requests_status_result = await client.execute(
		'SELECT * FROM deposit_requests_status'
	);
	console.log('deposit_requests_status:');
	console.table(deposit_requests_status_result.rows);

	const withdraw_requests_result = await client.execute('SELECT * FROM withdraw_requests');
	console.log('withdraw_requests:');
	console.table(withdraw_requests_result.rows);

	const withdraw_requests_status_result = await client.execute(
		'SELECT * FROM withdraw_requests_status'
	);
	console.log('withdraw_requests_status:');
	console.table(withdraw_requests_status_result.rows);

	const withdraw_provider_result = await client.execute('SELECT * FROM withdraw_provider');
	console.table('withdraw_provider:');
	console.table(withdraw_provider_result.rows);
}

main();
