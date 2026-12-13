# Hasil Pengujian

Perintah: node tests/kas.test.js
Syarat utama: saldo akhir = saldo awal + pemasukan - pengeluaran

| ID | Skenario | Hasil yang diharapkan | Hasil awal | Status akhir |
|----|----------|----------------------|------------|--------------|
| T1 | Pemasukan 50000, saldo awal 0 | 50000 | 50000 | Lulus |
| T2 | Pengeluaran 30000, saldo awal 100000 | 70000 | 130000 (gagal) | Lulus setelah perbaikan |
| T3 | Saldo awal 100000, masuk 75000, keluar 45000 | 130000 | 220000 (gagal) | Lulus setelah perbaikan |
| T4 | Jumlah negatif dan nol | Ditolak | Ditolak | Lulus |
| T5 | Saldo awal konfigurasi testing | 0 | 0 | Lulus |

Penyebab kegagalan: tanda operasi pengeluaran salah (+) pada hitungSaldo saat penyelesaian konflik.
Perbaikan: commit "fix: perbaiki tanda pengeluaran pada hitungSaldo".