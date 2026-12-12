let transaksi = [];

function tambahPemasukan(keterangan, jumlah) {
  if (!(jumlah > 0)) throw new Error("Jumlah harus lebih dari 0");
  transaksi.push({ jenis: "masuk", keterangan, jumlah, tanggal: new Date().toISOString() });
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