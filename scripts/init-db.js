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
            name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO permissions (id, name) VALUES (1, 'User');
        INSERT OR IGNORE INTO permissions (id, name) VALUES (2, 'Admin');

        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL,
            email varchar(255) NOT NULL UNIQUE,
            avatar TEXT,
            password TEXT NOT NULL,
            credits INTEGER NOT NULL DEFAULT 0,
            permission_id INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (permission_id) REFERENCES permissions (id) ON DELETE CASCADE
        );

        INSERT OR IGNORE INTO users (name, email, permission_id, password) VALUES ('Admin', 'admin@elclark.my.id', 2, 'admin');

        CREATE TABLE IF NOT EXISTS sessions (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            user_id INTEGER NOT NULL,
            token VARCHAR(255) NOT NULL UNIQUE,
            permission_id INTEGER NOT NULL DEFAULT 1,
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

        INSERT OR IGNORE INTO waste_types (id, name, price) VALUES (1, 'Plastik', 1000);
	    INSERT OR IGNORE INTO waste_types (id, name, price) VALUES (2, 'Kertas', 500);
	    INSERT OR IGNORE INTO waste_types (id, name, price) VALUES (3, 'Logam', 2000);
	    INSERT OR IGNORE INTO waste_types (id, name, price) VALUES (4, 'Kaca', 1500);
	    INSERT OR IGNORE INTO waste_types (id, name, price) VALUES (5, 'Kain', 500);
	    INSERT OR IGNORE INTO waste_types (id, name, price) VALUES (6, 'Karet', 500);

        CREATE TABLE IF NOT EXISTS deposit_requests_status (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO deposit_requests_status (id, name) VALUES (1, 'Menunggu Sampah');
        INSERT OR IGNORE INTO deposit_requests_status (id, name) VALUES (2, 'Diproses');
        INSERT OR IGNORE INTO deposit_requests_status (id, name) VALUES (3, 'Selesai');
        INSERT OR IGNORE INTO deposit_requests_status (id, name) VALUES (4, 'Dibatalkan');

        CREATE TABLE IF NOT EXISTS deposit_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            price INTEGER NOT NULL,
            weight INTEGER NOT NULL,
            user_id INTEGER NOT NULL,
            waste_bank_id INTEGER NOT NULL,
            waste_type_id INTEGER NOT NULL,
            status_id INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            FOREIGN KEY (waste_bank_id) REFERENCES waste_banks (id) ON DELETE CASCADE,
            FOREIGN KEY (waste_type_id) REFERENCES waste_types (id) ON DELETE CASCADE,
            FOREIGN KEY (status_id) REFERENCES deposit_requests_status (id)
        );

        CREATE TABLE IF NOT EXISTS withdraw_requests_status (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO withdraw_requests_status (id, name) VALUES (1, 'Menunggu Konfirmasi');
        INSERT OR IGNORE INTO withdraw_requests_status (id, name) VALUES (2, 'Diproses');
        INSERT OR IGNORE INTO withdraw_requests_status (id, name) VALUES (3, 'Selesai');
        INSERT OR IGNORE INTO withdraw_requests_status (id, name) VALUES (4, 'Dibatalkan');

        CREATE TABLE IF NOT EXISTS withdraw_provider (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            fee INTEGER NOT NULL DEFAULT 0,
            name varchar(255) NOT NULL UNIQUE,
            minimum INTEGER NOT NULL DEFAULT 0,
            require_bank_account BOOLEAN NOT NULL DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO withdraw_provider (id, fee, name, minimum, require_bank_account) VALUES (1, 0, 'Ambil di Tempat', 10000, 0);
	    INSERT OR IGNORE INTO withdraw_provider (id, fee, name, minimum, require_bank_account) VALUES (2, 6500, 'Transfer Bank', 10000, 1);

        CREATE TABLE IF NOT EXISTS user_bank_accounts (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            user_id INTEGER NOT NULL UNIQUE,
            bank_name varchar(255) NOT NULL,
            bank_code varchar(3) NOT NULL,
            account_name varchar(255) NOT NULL,
            account_number varchar(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS withdraw_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            amount INTEGER NOT NULL,
            user_id INTEGER NOT NULL,
            fee INTEGER NOT NULL DEFAULT 0,
            status_id INTEGER NOT NULL DEFAULT 1,
            provider_id INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            FOREIGN KEY (status_id) REFERENCES withdraw_requests_status (id),
            FOREIGN KEY (provider_id) REFERENCES withdraw_provider (id)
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
