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
            name varchar(64) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO permissions (name) VALUES ('User');
        INSERT OR IGNORE INTO permissions (name) VALUES ('Admin');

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
            address TEXT NOT NULL,
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

	    INSERT OR IGNORE INTO waste_banks (name, address, latitude, longitude) VALUES ('Bank Sampah 1', 'Jl. Bank Sampah 1', -6.200000, 106.816666);
	    INSERT OR IGNORE INTO waste_banks (name, address, latitude, longitude) VALUES ('Bank Sampah 2', 'Jl. Bank Sampah 2', -6.200000, 106.816666);
	    INSERT OR IGNORE INTO waste_banks (name, address, latitude, longitude) VALUES ('Bank Sampah 3', 'Jl. Bank Sampah 3', -6.200000, 106.816666);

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

        CREATE TABLE IF NOT EXISTS deposit_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            user_id INTEGER NOT NULL,
            waste_bank_id INTEGER NOT NULL,
            weight INTEGER NOT NULL,
            status INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
            FOREIGN KEY (waste_bank_id) REFERENCES waste_banks (id) ON DELETE CASCADE
        );
        
        CREATE TABLE IF NOT EXISTS deposit_status (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO deposit_status (name) VALUES ('Menunggu Sampah');
	    INSERT OR IGNORE INTO deposit_status (name) VALUES ('Ditolak');
	    INSERT OR IGNORE INTO deposit_status (name) VALUES ('Diterima');

        CREATE TABLE IF NOT EXISTS deposit_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            deposit_request_id INTEGER NOT NULL,
            waste_type_id INTEGER NOT NULL,
            weight INTEGER NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (deposit_request_id) REFERENCES deposit_requests (id) ON DELETE CASCADE,
            FOREIGN KEY (waste_type_id) REFERENCES waste_types (id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS withdraw_requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            user_id INTEGER NOT NULL,
            amount INTEGER NOT NULL,
            status INTEGER NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS withdraw_status (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO withdraw_status (name) VALUES ('Menunggu Konfirmasi');
	    INSERT OR IGNORE INTO withdraw_status (name) VALUES ('Diproses');
	    INSERT OR IGNORE INTO withdraw_status (name) VALUES ('Ditolak');
	    INSERT OR IGNORE INTO withdraw_status (name) VALUES ('Selesai');

        CREATE TABLE IF NOT EXISTS withdraw_provider (
            id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL UNIQUE,
            name varchar(255) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
        );

        INSERT OR IGNORE INTO withdraw_provider (name) VALUES ('OVO');
	    INSERT OR IGNORE INTO withdraw_provider (name) VALUES ('DANA');
	    INSERT OR IGNORE INTO withdraw_provider (name) VALUES ('GOPAY');
	    INSERT OR IGNORE INTO withdraw_provider (name) VALUES ('LINKAJA');
	    INSERT OR IGNORE INTO withdraw_provider (name) VALUES ('SHOPEEPAY');
	    INSERT OR IGNORE INTO withdraw_provider (name) VALUES ('BANK');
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

	const deposit_status_result = await client.execute('SELECT * FROM deposit_status');
	console.table('deposit_status:');
	console.table(deposit_status_result.rows);

	const withdraw_status_result = await client.execute('SELECT * FROM withdraw_status');
	console.table('withdraw_status:');
	console.table(withdraw_status_result.rows);

	const withdraw_provider_result = await client.execute('SELECT * FROM withdraw_provider');
	console.table('withdraw_provider:');
	console.table(withdraw_provider_result.rows);
}

main();
