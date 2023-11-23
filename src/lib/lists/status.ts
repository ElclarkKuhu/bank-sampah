export const deposit_status = [
	'Mohon antar sampah Anda ke Bank Sampah yang dipilih.',
	'Sampah Anda sedang diproses oleh Bank Sampah.',
	'Sampah Anda sudah selesai diproses oleh Bank Sampah.',
	'Proses setor sampah dibatalkan.'
];

export const withdraw_status: {
	[key: number]: {
		name: string;
		about: string;
	}[];
} = {
	1: [
		{
			name: 'Menunggu',
			about: 'Silahkan datang ke bank sampah dan tunjukkan kode ini kepada petugas'
		},
		{
			name: 'Diproses',
			about: 'Penarikan sedang diproses oleh petugas'
		},
		{
			name: 'Selesai',
			about: 'Penarikan selesai'
		},
		{
			name: 'Dibatalkan',
			about: 'Penarikan dibatalkan'
		}
	],
	2: [
		{
			name: 'Menunggu Konfirmasi',
			about: 'Permintaan penarikan saldo sedang menunggu konfirmasi dari admin.'
		},
		{
			name: 'Diproses',
			about: 'Penarikan sedang diproses oleh admin'
		},
		{
			name: 'Selesai',
			about: 'Penarikan selesai'
		},
		{
			name: 'Dibatalkan',
			about: 'Penarikan dibatalkan'
		}
	]
};
