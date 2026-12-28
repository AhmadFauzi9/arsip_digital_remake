import { TEACHER_NAVIGATION } from "@/utils/teacherNavigation";
// Hanya halaman yang sudah tersedia; pencarian data arsip menunggu backend.
import { isAdminRole, isSuperRole } from "@/utils/previewRoles";
export const SEARCH_PAGES = [
  { label: "Pengaturan Raport", href: "/settings/raport", keywords: "kop sekolah madrasah logo tanda tangan nipy tanggal kelengkapan sts", ledgerOnly: true },
  { label: "Cetak Raport", href: "/cetak-raport", keywords: "sts pdf pratinjau cetak raport leger", ledgerOnly: true },
  { label: "Leger Nilai", href: "/leger", keywords: "rekap nilai raport kelas kunci kelengkapan sts", ledgerOnly: true },
  { label: "Setor Nilai", href: "/setor-nilai", keywords: "penilaian uh sts draft kirim dkn nilai guru mapel", staffOnly: true },
  { label: "Mata Pelajaran", href: "/settings/master/mapel", keywords: "pengaturan master mapel kode nama kelompok status aktif nonaktif" },
  ...TEACHER_NAVIGATION.flatMap(group => group.items.map(({ label, href, keywords }) => ({ label, href, keywords }))),
 {label:"Arsip Ijazah",href:"/arsip_ijazah",keywords:"ijazah kelulusan nomor keputusan pdf"},
 {label:"Trash Ijazah",href:"/trash_ijazah",keywords:"sampah ijazah pulihkan hapus permanen"},
 {label:"Riwayat Ijazah",href:"/riwayat_ijazah",keywords:"log perubahan ijazah sebelum sesudah pengubah"},
 {label:"Log Upload Ijazah",href:"/log_upload_ijazah",keywords:"batch unggah pdf ijazah sukses gagal parsial"},
 {label:"Arsip SKL",href:"/arsip_skl",keywords:"surat keterangan lulus upload skl pdf"},
 {label:"Kleper",href:"/kleper",keywords:"buku kleper nomor induk huruf kelas tahun masuk keluar siswa"},
 {label:"Log Upload SKL",href:"/log_upload_skl",keywords:"batch unggah skl sukses gagal duplikat dilewati"},
  { label: "Raport STS", href: "/raport_siswa/sts", keywords: "mid sts radister raport tengah semester pdf batch" },
  { label: "Arsip Tersimpan Berkas Siswa", href: "/berkas_siswa/arsip", keywords: "arsip tersimpan tahun berkas ijazah kk" },
  { label: "Raport Semester", href: "/raport_siswa/semester", keywords: "arsip raport ganjil genap pdf batch ocr" },
  { label: "Arsip Berkas Siswa", href: "/berkas_siswa", keywords: "ijazah depan transkrip kk berkas upload dokumen siswa" },
  { label: "Data Siswa", href: "/master_siswa", keywords: "master siswa nis nisn biodata buku induk orang tua wali" },
  { label: "Alumni", href: "/master_siswa/alumni", keywords: "siswa lulus kelulusan kelas terakhir biodata" },
  { label: "Master Data Siswa", href: "/settings/master/siswa", keywords: "pengaturan biodata wajib opsional isian kolom formulir siswa" },
  { label:"Daftar Akun Admin", href:"/settings/admin-accounts", keywords:"superuser superadmin akun administrator", superOnly:true },
  { label: "Hak Akses", href: "/settings/access", keywords: "pengaturan izin user permission fitur guru" },
  { label: "Master Kelas", href: "/settings/master/kelas", keywords: "pengaturan tingkat rombel" },
  { label: "Periode Akademik", href: "/settings/master/tahun", keywords: "pengaturan master tahun ajaran pelajaran aktif periode akademik semester ganjil genap pengisian nilai" },
  { label: "Dashboard Utama", href: "/home", keywords: "beranda statistik" },
  { label: "Profil Saya", href: "/profil", keywords: "nama username email foto password biodata guru nip niy lahir kelamin nomor hp" },
  { label: "Aktivitas Akun", href: "/riwayat-akun", keywords: "riwayat log" },
  { label: "Keamanan Akun", href: "/keamanan-akun", keywords: "authenticator pemulihan sesi" },
];

export function searchPages(query, role) {
  const words = query.trim().toLocaleLowerCase("id-ID").split(/\s+/).filter(Boolean);
  return words.length ? SEARCH_PAGES.filter(page => (!page.ledgerOnly || isAdminRole(role) || role === "wali_kelas") && (!page.superOnly || isSuperRole(role)) && (!page.staffOnly || isAdminRole(role) || ["guru", "wali_kelas"].includes(role)) && (isAdminRole(role) || page.href === "/settings/raport" && role === "wali_kelas" || !["/guru/", "/settings/", "/wali-kelas", "/master_siswa"].some(prefix => page.href.startsWith(prefix))) && words.every(word =>
    `${page.label} ${page.keywords}`.toLocaleLowerCase("id-ID").includes(word))) : [];
}
