const assert = require("assert");
const CONFIG = require("../config/testing.js");
const kas = require("../js/kas.js");

let lulus = 0, gagal = 0;
function uji(nama, fn) {
  kas.resetData();
  try { fn(); console.log("LULUS :", nama); lulus++; }
  catch (e) { console.log("GAGAL :", nama, "-", e.message.split("\n")[0]); gagal++; }
}

uji("T1 pemasukan menambah saldo", () => {
  kas.tambahPemasukan("Iuran", 50000);
  assert.strictEqual(kas.hitungSaldo(0), 50000);
});

uji("T2 pengeluaran mengurangi saldo", () => {
  kas.tambahPengeluaran("ATK", 30000);
  assert.strictEqual(kas.hitungSaldo(100000), 70000);
});

uji("T3 saldo akhir = saldo awal + pemasukan - pengeluaran", () => {
  const awal = 100000;
  kas.tambahPemasukan("Iuran", 50000);
  kas.tambahPemasukan("Donasi", 25000);
  kas.tambahPengeluaran("ATK", 30000);
  kas.tambahPengeluaran("Konsumsi", 15000);
  assert.strictEqual(kas.hitungSaldo(awal), awal + 75000 - 45000);
});

uji("T4 jumlah tidak valid ditolak", () => {
  assert.throws(() => kas.tambahPemasukan("x", -5));
  assert.throws(() => kas.tambahPengeluaran("x", 0));
});

uji("T5 konfigurasi testing memakai saldo awal 0", () => {
  assert.strictEqual(CONFIG.saldoAwal, 0);
});

console.log(`\nLulus: ${lulus}, Gagal: ${gagal}`);
process.exit(gagal ? 1 : 0);