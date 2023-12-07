# Bank Sampah

Bank Sampah adalah Prgressive Web App yang dibuat dengan menggunakan SvelteKit. Bank Sampah adalah sistem yang memberikan insertif kepada masyarakat yang mengumpulkan dan mendaur ulang sampah.

## Memulai

Sebelum memulai, pastikan anda sudah menginstall [Node.js](https://nodejs.org/en/). dan membuat file _.env_ dengan isi sebagai berikut:

```yaml
    # General
    DEPOSIT_LIMIT = <DEPOSIT_LIMIT> # Limit deposit sampah (Kg)

    # Email API
    MAIL_CLIENT_ID = <CLIENT_ID_EMAIL_API> # Client ID dari Email API
    MAIL_CLIENT_SECRET = <CLIENT_SECRET_EMAIL_API> # Client Secret dari Email API

    # LibSQL
    LIBSQL_TYPE = <node | web> # 'web' untuk Cloudflare Workers, Vercel Edge Functions, dll.
    LIBSQL_HOST = <HOST_LIBSQL> # (misal: https://libsql.example.com)
    LIBSQL_AUTH_TOKEN = <AUTH_TOKEN_LIBSQL> # Auth Token dari LibSQL
```

Setelah itu, install dependencies:

```bash
npm install
```

## Menjalankan

Sebelum Menjalankan pertamakali, kita inisialisasi database dengan menjalankan perintah:

```bash
npm run init:db
```

Setelah itu, kita jalankan aplikasi dengan perintah:

```bash
npm run build
```

Setelah itu, kita jalankan aplikasi dengan perintah:

```bash
npm run preview
```

## Developing

Untuk mengembangkan aplikasi, kita jalankan perintah:

```bash
npm run dev
```

## Adapter

Untuk mengubah adapter, kita dapat mengubah file _svelte.config.js_. Untuk lebih lanjut, silahkan baca dokumentasi [SvelteKit](https://kit.svelte.dev/docs#adapters).
