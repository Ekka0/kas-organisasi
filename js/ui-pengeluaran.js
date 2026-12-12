function aksiPengeluaran() {
  try {
    const ket = el("keluar-ket").value.trim() || "Pengeluaran";
    tambahPengeluaran(ket, Number(el("keluar-jml").value));
    el("keluar-ket").value = "";
    el("keluar-jml").value = "";
    tampilkanPesan("Pengeluaran berhasil dicatat");
    if (typeof renderLaporan === "function") renderLaporan();
  } catch (e) { tampilkanPesan(e.message, "err"); }
}