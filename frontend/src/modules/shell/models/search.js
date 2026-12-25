// Hanya halaman yang sudah tersedia; pencarian data arsip menunggu backend.
import { isAdminRole, isSuperRole } from "@/utils/previewRoles";
export const SEARCH_PAGES = [
  { label: "Arsip Tersimpan Berkas Siswa", href: "/berkas_siswa/arsip", keywords: "arsip tersimpan tahun berkas ijazah kk" },
  { label: "Raport Semester", href: "/raport_siswa/semester", keywords: "arsip raport ganjil genap pdf batch ocr" },
  { label: "Arsip Berkas Siswa", href: "/berkas_siswa", keywords: "ijazah depan transkrip kk berkas upload dokumen siswa" },
  { label: "Data Siswa", href: "/master_siswa", keywords: "master siswa nis nisn biodata buku induk orang tua wali" },
  { label: "Master Data Siswa", href: "/settings/master/siswa", keywords: "pengaturan biodata wajib opsional isian kolom formulir siswa" },
  { label:"Daftar Akun Admin", href:"/settings/admin-accounts", keywords:"superuser superadmin akun administrator", superOnly:true },
  { label: "Master Jabatan", href: "/guru/master-jabatan", keywords: "guru jabatan koordinator struktur organisasi penugasan" },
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

export function searchPages(query, role) {
  const words = query.trim().toLocaleLowerCase("id-ID").split(/\s+/).filter(Boolean);
  return words.length ? SEARCH_PAGES.filter(page => (!page.superOnly || isSuperRole(role)) && (isAdminRole(role) || !["/guru/", "/settings/", "/wali-kelas", "/master_siswa"].some(prefix => page.href.startsWith(prefix))) && words.every(word =>
    `${page.label} ${page.keywords}`.toLocaleLowerCase("id-ID").includes(word))) : [];
}
