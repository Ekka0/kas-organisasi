const CONFIG = CONFIG_ENV;
const ENV = CONFIG.env;

function renderLaporan() {
  const data = getTransaksi();
  const jumlah = (jenis) =>
    data.filter((t) => t.jenis === jenis).reduce((a, t) => a + t.jumlah, 0);
  const akhir = hitungSaldo(CONFIG.saldoAwal);

  el("judul").textContent = CONFIG.namaApp;
  el("env-badge").textContent = ENV;
  el("lap-awal").textContent = formatRupiah(CONFIG.saldoAwal);
  el("lap-masuk").textContent = formatRupiah(jumlah("masuk"));
  el("lap-keluar").textContent = formatRupiah(jumlah("keluar"));
  el("lap-akhir").textContent = formatRupiah(akhir);
  el("lap-akhir").className = akhir < 0 ? "negatif" : "";

  el("lap-daftar").innerHTML = data.length
    ? data.slice().reverse().map((t) => `
        <tr>
          <td>${new Date(t.tanggal).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}</td>
          <td><span class="tag ${t.jenis}">${t.jenis === "masuk" ? "Masuk" : "Keluar"}</span></td>
          <td>${escapeHtml(t.keterangan)}</td>
          <td class="angka">${t.jenis === "masuk" ? "+" : "-"} ${formatRupiah(t.jumlah)}</td>
        </tr>`).join("")
    : `<tr><td colspan="4" class="kosong">Belum ada transaksi</td></tr>`;
}
renderLaporan();