// Hanya halaman yang sudah tersedia; pencarian data arsip menunggu backend.
export const SEARCH_PAGES = [
  { label: "Koordinator", href: "/guru/koordinator", keywords: "guru jabatan struktur organisasi penugasan" },
  { label: "Wali Kelas", href: "/wali-kelas", keywords: "guru penugasan kelas tahun rombel" },
  { label: "Hak Akses", href: "/settings/access", keywords: "pengaturan izin user permission fitur guru" },
  { label: "Master Kelas", href: "/settings/master/kelas", keywords: "pengaturan tingkat rombel" },
  { label: "Master Tahun Ajaran", href: "/settings/master/tahun", keywords: "pengaturan tahun pelajaran aktif periode" },
  { label: "Dashboard Utama", href: "/home", keywords: "beranda statistik" },
  { label: "Data Guru", href: "/guru/data", keywords: "master guru tenaga pendidik jabatan" },
  { label: "Riwayat Penugasan", href: "/guru/riwayat-penugasan", keywords: "guru histori wali kelas jabatan koordinator tahun" },
  { label: "Profil Saya", href: "/profil", keywords: "nama username email foto password biodata guru nip niy lahir kelamin nomor hp" },
  { label: "Aktivitas Akun", href: "/riwayat-akun", keywords: "riwayat log" },
  { label: "Keamanan Akun", href: "/keamanan-akun", keywords: "authenticator pemulihan sesi" },
];

export function searchPages(query) {
  const words = query.trim().toLocaleLowerCase("id-ID").split(/\s+/).filter(Boolean);
  return words.length ? SEARCH_PAGES.filter(page => words.every(word =>
    `${page.label} ${page.keywords}`.toLocaleLowerCase("id-ID").includes(word))) : [];
}
