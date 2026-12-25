// Menu asli SI-MATSAMA; fungsi murni, tanpa state atau API.
import { isAdminRole, isSuperRole } from "@/utils/previewRoles";
export function buildSidebarNavigation({ pathname, user, role, loading, hasPermission }) {
  const roleLower = String(role || "").toLowerCase();
  const isAdminOrSuper = isAdminRole(roleLower);
  const isActive = path => pathname === path || pathname.startsWith(path + "/");
  const isBerkasRoute = pathname === "/berkas_siswa" || pathname.startsWith("/berkas_siswa/");
  const canReadRaport = !loading && Boolean(user) && ["superuser", "admin", "guru"].includes(roleLower) && hasPermission("raport.read");
  const guruMenuItems = [
    {href:"/guru/data",label:"Data Guru",icon:"/icons/add-profile-white.svg",active:pathname === "/guru/data" || pathname.startsWith("/guru/data/")},
    ...(isAdminOrSuper ? [{href:"/wali-kelas",label:"Wali Kelas",icon:"/icons/toga.svg",active:pathname === "/wali-kelas" || pathname.startsWith("/wali-kelas/") || pathname === "/guru/wali-kelas"}] : []),
    {href:"/guru/master-jabatan",label:"Master Jabatan",icon:"/icons/user-card.svg",active:pathname === "/guru/master-jabatan" || pathname.startsWith("/guru/master-jabatan/")},
    {href:"/guru/riwayat-penugasan",label:"Riwayat Penugasan",icon:"/icons/log-white.svg",active:isActive("/guru/riwayat-penugasan")},
  ];
  const berkasMenuItems = [
    {
      href: "/berkas_siswa",
      label: "Arsip Berkas Siswa",
      icon: "/icons/report.svg",
      active:
        isBerkasRoute &&
        !pathname.startsWith("/berkas_siswa/arsip") &&
        !pathname.startsWith("/berkas_siswa/trash_berkas_siswa") &&
        !pathname.startsWith("/berkas_siswa/riwayat") &&
        !pathname.startsWith("/berkas_siswa/proses"),
    },
    {
      href: "/berkas_siswa/arsip",
      label: "Arsip Tersimpan",
      icon: "/icons/white-archive-bookfile.svg",
      active:
        pathname === "/berkas_siswa/arsip" ||
        pathname.startsWith("/berkas_siswa/arsip/"),
    },
    ...(isAdminOrSuper
      ? [
          {
            href: "/berkas_siswa/trash_berkas_siswa",
            label: "Sampah Berkas",
            icon: "/icons/trash-white.svg",
            active:
              pathname === "/berkas_siswa/trash_berkas_siswa" ||
              pathname.startsWith("/berkas_siswa/trash_berkas_siswa/"),
          },
        ]
      : []),
    {
      href: "/berkas_siswa/riwayat",
      label: "Log Upload Berkas",
      icon: "/icons/log-white.svg",
      active:
        pathname === "/berkas_siswa/riwayat" ||
        pathname.startsWith("/berkas_siswa/riwayat/"),
    },
    ...(isAdminOrSuper
      ? [
          {
            href: "/berkas_siswa/proses",
            label: "Pemantauan Berkas",
            icon: "/icons/info-circle.svg",
            active:
              pathname === "/berkas_siswa/proses" ||
              pathname.startsWith("/berkas_siswa/proses/"),
          },
        ]
      : []),
  ];


  const groups = [
    {key: "guru", title: "Data Guru", icon: "/icons/toga.svg", items: guruMenuItems},
    {key: "berkas", title: "Berkas Siswa", icon: "/icons/report.svg", items: berkasMenuItems},
    ...(canReadRaport ? [{key: "raport", title: "Arsip Raport", icon: "/icons/notebook.svg", items: [
      {href: "/raport_siswa/mid",label: "Raport MID",icon: "/icons/layout-4-white.svg",active: isActive("/raport_siswa/mid")},
      {href: "/raport_siswa/semester",label: "Raport Semester",icon: "/icons/note.svg",active: isActive("/raport_siswa/semester")},
    ]}] : []),
    ...(isAdminOrSuper ? [{key: "ijazah", title: "Ijazah", icon: "/icons/graduate.svg", items: [
      {href: "/arsip_ijazah",label: "Arsip Ijazah",icon: "/icons/file-certificate-white.svg",active: isActive("/arsip_ijazah")},
      {href: "/trash_ijazah",label: "Sampah",icon: "/icons/trash-white.svg",active: isActive("/trash_ijazah")},
      {href: "/riwayat_ijazah",label: "Riwayat Ijazah",icon: "/icons/event-date-&-time.svg",active: isActive("/riwayat_ijazah")},
      {href: "/log_upload_ijazah",label: "Log Upload Ijazah",icon: "/icons/double-document-white.svg",active: isActive("/log_upload_ijazah")},
    ]}] : []),
    {key: "skl", title: "SKL", icon: "/icons/list-check-2-white.svg", items: [
      {href: "/arsip_skl",label: "Arsip SKL",icon: "/icons/list-check-2-white.svg",active: isActive("/arsip_skl")},
      {href: "/log_upload_skl",label: "Log Upload SKL",icon: "/icons/double-document-white.svg",active: isActive("/log_upload_skl")},
    ]},
    {key: "induk", title: "Buku Induk Siswa", icon: "/icons/book-white.svg", items: [
      {label: "Buku Induk",icon: "/icons/book-white.svg",disabled: true},
      {label: "Kleper",icon: "/icons/list.svg",disabled: true},
      {label: "Leger",icon: "/icons/layout-4-white.svg",disabled: true},
    ]},
  ];


  const sections = [
    ...(isAdminOrSuper ? [{ key: "master", title: "Master Data", items: [
      { group: groups.find(group => group.key === "guru") },
      ...(isAdminOrSuper && hasPermission("student.read") ? [{ link: {
        href: "/master_siswa", label: "Data Siswa", icon: "/icons/user-card.svg", active: isActive("/master_siswa"),
      } }] : []),
    ] }] : []),
    { key: "arsip", title: "Arsip Akademik", items: groups.filter(group => group.key !== "guru").map(group => ({ group })) },
    { key: "administrasi", title: "Administrasi", items: [...(isSuperRole(roleLower) ? [{ link: { href:"/settings/admin-accounts", label:"Daftar Akun Admin", icon:"/icons/user-card.svg", active:isActive("/settings/admin-accounts") } }] : []), { link: {
      label: "Surat Menyurat", icon: "/icons/lock-white.svg", disabled: true,
    } }] },
  ];
  return { groups, sections, isActive, isAdminOrSuper };
}
