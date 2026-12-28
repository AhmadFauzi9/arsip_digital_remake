import { MENU_ICONS } from "./menuIcons";

// Satu sumber kelompok, label, rute, pencarian dan breadcrumb guru.
export const TEACHER_NAVIGATION = [
  { key: "guru", title: "Data Guru", icon: MENU_ICONS.teacherData, items: [
    { href: "/guru/data", label: "Daftar Guru", icon: MENU_ICONS.teacherDirectory, keywords: "data guru master biodata akun tenaga pendidik kepegawaian" },
    { href: "/guru/nonaktif", label: "Guru Nonaktif", icon: MENU_ICONS.teacherInactive, adminOnly: true, keywords: "data guru akun nonaktif aktifkan kembali alasan tanggal" },
  ] },
  { key: "penugasan-guru", title: "Penugasan Guru", icon: MENU_ICONS.teacherAssignments, items: [
    { href: "/guru/mapel", label: "Guru Mapel", icon: MENU_ICONS.teacherSubject, adminOnly: true, keywords: "penugasan guru mengajar mata pelajaran kelas semester radister" },
    { href: "/wali-kelas", label: "Wali Kelas", icon: MENU_ICONS.teacherHomeroom, adminOnly: true, aliases: ["/guru/wali-kelas"], keywords: "penugasan guru kelas tahun rombel" },
    { href: "/guru/master-jabatan", label: "Master Jabatan", icon: MENU_ICONS.teacherPositions, aliases: ["/guru/koordinator"], keywords: "penugasan guru jabatan koordinator struktur organisasi" },
    { href: "/guru/riwayat-penugasan", label: "Riwayat Penugasan", icon: MENU_ICONS.teacherHistory, keywords: "penugasan guru histori wali kelas jabatan koordinator mapel tahun" },
  ] },
];

export function teacherBreadcrumbItems(href) {
  const group = TEACHER_NAVIGATION.find(group => group.items.some(item => item.href === href));
  const item = group?.items.find(item => item.href === href);
  return [{ label: "Beranda", href: "/home", icon: MENU_ICONS.home },
    ...(group ? [{ label: group.title }] : []), ...(item ? [{ label: item.label }] : [])];
}

export function teacherPageIconProps(href) {
  return TEACHER_NAVIGATION.flatMap(group => group.items).find(item => item.href === href)?.icon;
}
