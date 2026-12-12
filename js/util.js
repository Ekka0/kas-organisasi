const el = (id) => document.getElementById(id);

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function escapeHtml(teks) {
  return String(teks).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function tampilkanPesan(teks, tipe) {
  const t = document.createElement("div");
  t.className = "toast " + (tipe || "ok");
  t.textContent = teks;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}