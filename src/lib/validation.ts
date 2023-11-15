// WARNING: This Module is shared between client and server

export function email(email: string) {
	const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!email_regex.test(email)) throw 'Email tidak valid, pastikan email yang anda masukkan benar';
	return true;
}

export function name(name: string) {
	if (name.length < 3) throw 'Nama terlalu pendek, minimal 3 karakter';
	if (name.length > 64) throw 'Nama terlalu panjang, maksimal 64 karakter';
	return true;
}

export function password(password: string) {
	if (password.length < 8) throw 'Password terlalu pendek, minimal 8 karakter';
	if (password.length > 64) throw 'Password terlalu panjang, maksimal 64 karakter';
	return true;
}
