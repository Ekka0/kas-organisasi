let transaksi = [];

function tambahPemasukan(keterangan, jumlah) {
  // TODO: diisi di branch feature-pemasukan
}

function tambahPengeluaran(keterangan, jumlah) {
  // TODO: diisi di branch feature-pengeluaran
}

function hitungSaldo(saldoAwal) {
  return saldoAwal;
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