function aksiPemasukan() {
  try {
    const ket = el("masuk-ket").value.trim() || "Pemasukan";
    tambahPemasukan(ket, Number(el("masuk-jml").value));
    el("masuk-ket").value = "";
    el("masuk-jml").value = "";
    tampilkanPesan("Pemasukan berhasil dicatat");
    if (typeof renderLaporan === "function") renderLaporan();
  } catch (e) { tampilkanPesan(e.message, "err"); }
}