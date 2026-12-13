let transaksi = [];

function tambahPemasukan(keterangan, jumlah) {
  if (!(jumlah > 0)) throw new Error("Jumlah harus lebih dari 0");
  transaksi.push({ jenis: "masuk", keterangan, jumlah, tanggal: new Date().toISOString() });
}

function tambahPengeluaran(keterangan, jumlah) {
  if (!(jumlah > 0)) throw new Error("Jumlah harus lebih dari 0");
  transaksi.push({ jenis: "keluar", keterangan, jumlah, tanggal: new Date().toISOString() });
}

function hitungSaldo(saldoAwal) {
  const masuk = transaksi
    .filter(t => t.jenis === "masuk")
    .reduce((a, t) => a + t.jumlah, 0);
  const keluar = transaksi
    .filter(t => t.jenis === "keluar")
    .reduce((a, t) => a + t.jumlah, 0);
  return saldoAwal + masuk - keluar;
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