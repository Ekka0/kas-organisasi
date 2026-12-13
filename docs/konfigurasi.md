# Dokumentasi Konfigurasi

Konfigurasi dipisah menjadi tiga berkas di folder config/.

| Berkas | Lingkungan | saldoAwal | debug | Keterangan |
|--------|-----------|-----------|-------|-----------|
| config/development.js | development | 100000 | true | Data contoh untuk pengembangan, dipakai index.html |
| config/testing.js | testing | 0 | true | Dipakai tests/kas.test.js |
| config/production.js | production | 0 | false | Penggunaan sebenarnya |

Perbedaan utama: nama aplikasi, saldo awal, dan mode debug.

## Cara berpindah lingkungan
Di index.html, ubah satu baris <script src="config/development.js"></script>
menjadi config/production.js untuk mode production.

## Keamanan
Berkas .env tidak disimpan di repository (diabaikan oleh .gitignore). Berkas .env.example hanya contoh tanpa isi rahasia. Tidak ada password, API key, atau kredensial di dalam kode.

## Riwayat perubahan konfigurasi
- Penambahan tiga berkas konfigurasi: development, testing, production