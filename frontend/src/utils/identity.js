// Aturan identitas yang dipakai bersama oleh form akun dan master guru.
export function getJakartaDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(date);
}

export function validateIdentity(draft, today) {
  if (!draft.nama.trim()) return "Nama lengkap wajib diisi.";
  if (draft.tanggal_lahir && draft.tanggal_lahir > today) return "Tanggal lahir tidak boleh melewati hari ini.";
  if (draft.jenis_kelamin && !["L", "P"].includes(draft.jenis_kelamin)) return "Pilih jenis kelamin yang tersedia.";
  if (draft.no_hp && !/^\+?[\d\s()-]{8,20}$/.test(draft.no_hp.trim())) return "Isi nomor HP 8–20 karakter berupa angka, spasi, +, tanda kurung atau tanda hubung.";
  return "";
}
