// Hanya halaman yang sudah tersedia; pencarian data arsip menunggu backend.
export const SEARCH_PAGES = [
  { label: "Dashboard Utama", href: "/home", keywords: "beranda statistik" },
  { label: "Profil Akun", href: "/profil", keywords: "nama username email foto password" },
  { label: "Aktivitas Akun", href: "/riwayat-akun", keywords: "riwayat log" },
  { label: "Keamanan Akun", href: "/keamanan-akun", keywords: "authenticator pemulihan sesi" },
];

export function searchPages(query) {
  const words = query.trim().toLocaleLowerCase("id-ID").split(/\s+/).filter(Boolean);
  return words.length ? SEARCH_PAGES.filter(page => words.every(word =>
    `${page.label} ${page.keywords}`.toLocaleLowerCase("id-ID").includes(word))) : [];
}
