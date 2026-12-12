let transaksi = [];

function tambahPemasukan(keterangan, jumlah) {
  // TODO: diisi di branch feature-pemasukan
}

function tambahPengeluaran(keterangan, jumlah) {
  // TODO: diisi di branch feature-pengeluaran
}

function hitungSaldo(saldoAwal) {
  const masuk = transaksi
    .filter(t => t.jenis === "masuk")
    .reduce((a, t) => a + t.jumlah, 0);
  const keluar = transaksi
    .filter(t => t.jenis === "keluar")
    .reduce((a, t) => a + t.jumlah, 0);
  return saldoAwal + masuk + keluar;
}

function getTransaksi() {
  return transaksi;
}

function resetData() {
  transaksi = [];
}

if (typeof module !== "undefined") {
  module.exports = { tambahPemasukan, tambahPengeluaran, hitungSaldo, getTransaksi, resetData };
}