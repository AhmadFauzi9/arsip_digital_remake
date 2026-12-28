import { TEACHER_NAVIGATION } from "@/utils/teacherNavigation";
import { MENU_ICONS } from "@/utils/menuIcons";
// Menu asli SI-MATSAMA; fungsi murni, tanpa state atau API.
import { isAdminRole, isSuperRole } from "@/utils/previewRoles";
export function buildSidebarNavigation({ pathname, user, role, loading, hasPermission }) {
  const roleLower = String(role || "").toLowerCase();
  const isAdminOrSuper = isAdminRole(roleLower);
  const isActive = path => pathname === path || pathname.startsWith(path + "/");
  const isBerkasRoute = pathname === "/berkas_siswa" || pathname.startsWith("/berkas_siswa/");
  const canReadRaport = !loading && Boolean(user) && ["superuser", "admin", "guru"].includes(roleLower) && hasPermission("raport.read");
  const teacherGroups = TEACHER_NAVIGATION.map(group => ({ ...group,
    items: group.items.filter(item => !item.adminOnly || isAdminOrSuper).map(item => ({ ...item,
      active: isActive(item.href) || (item.aliases || []).some(isActive) })),
  }));
  const berkasMenuItems = [
    {
      href: "/berkas_siswa",
      label: "Arsip Berkas Siswa",
      icon: MENU_ICONS.studentFiles,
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
      icon: MENU_ICONS.archive,
      active:
        pathname === "/berkas_siswa/arsip" ||
        pathname.startsWith("/berkas_siswa/arsip/"),
    },
    ...(isAdminOrSuper
      ? [
          {
            href: "/berkas_siswa/trash_berkas_siswa",
            label: "Sampah Berkas",
            icon: MENU_ICONS.trash,
            active:
              pathname === "/berkas_siswa/trash_berkas_siswa" ||
              pathname.startsWith("/berkas_siswa/trash_berkas_siswa/"),
          },
        ]
      : []),
    {
      href: "/berkas_siswa/riwayat",
      label: "Log Upload Berkas",
      icon: MENU_ICONS.history,
      active:
        pathname === "/berkas_siswa/riwayat" ||
        pathname.startsWith("/berkas_siswa/riwayat/"),
    },
    ...(isAdminOrSuper
      ? [
          {
            href: "/berkas_siswa/proses",
            label: "Pemantauan Berkas",
            icon: MENU_ICONS.information,
            active:
              pathname === "/berkas_siswa/proses" ||
              pathname.startsWith("/berkas_siswa/proses/"),
          },
        ]
      : []),
  ];


  const gradeItems = [
    ...((isAdminOrSuper || ["guru", "wali_kelas"].includes(roleLower)) && hasPermission("grades.read") ? [{ href: "/setor-nilai", label: "Setor Nilai", icon: MENU_ICONS.gradeSubmission, active: isActive("/setor-nilai") }] : []),
    ...((isAdminOrSuper || roleLower === "wali_kelas") && hasPermission("ledger.read") ? [{ href: "/leger", label: "Leger Nilai", icon: MENU_ICONS.ledger, active: isActive("/leger") }] : []),
    ...((isAdminOrSuper || roleLower === "wali_kelas") && hasPermission("report_print.read") ? [{ href: "/cetak-raport", label: "Cetak Raport", icon: MENU_ICONS.reportPrinting, active: isActive("/cetak-raport") }] : []),
    ...((isAdminOrSuper || roleLower === "wali_kelas") && hasPermission("report_settings.read") ? [{ href: "/settings/raport", label: "Pengaturan Raport", icon: MENU_ICONS.reportSettings, active: isActive("/settings/raport") }] : []),
  ];
  const gradeGroups = !loading && user && gradeItems.length ? [{ key: "penilaian", title: "Penilaian & Raport", icon: MENU_ICONS.gradeSubmission, items: gradeItems }] : [];
  const groups = [
    ...gradeGroups,
    ...teacherGroups,
    ...(isAdminOrSuper && hasPermission("student.read") ? [{key: "siswa", title: "Data Siswa", icon: MENU_ICONS.identity, items: [
      {href: "/master_siswa", label: "Data Siswa", icon: MENU_ICONS.identity, active: pathname === "/master_siswa"},
      {href: "/master_siswa/alumni", label: "Alumni", icon: MENU_ICONS.graduation, active: isActive("/master_siswa/alumni")},
    ]}] : []),
    {key: "berkas", title: "Berkas Siswa", icon: MENU_ICONS.studentFiles, items: berkasMenuItems},
    ...(canReadRaport ? [{key: "raport", title: "Arsip Raport", icon: "/icons/notebook.svg", items: [
      {href: "/raport_siswa/sts",label: "Raport STS",icon: MENU_ICONS.sts,active: isActive("/raport_siswa/sts")},
      {href: "/raport_siswa/semester",label: "Raport Semester",icon: MENU_ICONS.semester,active: isActive("/raport_siswa/semester")},
    ]}] : []),
    ...(isAdminOrSuper ? [{key: "ijazah", title: "Ijazah", icon: "/icons/graduate.svg", items: [
      {href: "/arsip_ijazah",label: "Arsip Ijazah",icon: MENU_ICONS.diploma,active: isActive("/arsip_ijazah")},
      {href: "/trash_ijazah",label: "Trash Ijazah",icon: MENU_ICONS.trash,active: isActive("/trash_ijazah")},
      {href: "/riwayat_ijazah",label: "Riwayat Ijazah",icon: MENU_ICONS.calendar,active: isActive("/riwayat_ijazah")},
      {href: "/log_upload_ijazah",label: "Log Upload Ijazah",icon: MENU_ICONS.uploadLog,active: isActive("/log_upload_ijazah")},
    ]}] : []),
    {key: "skl", title: "SKL", icon: MENU_ICONS.skl, items: [
      {href: "/arsip_skl",label: "Arsip SKL",icon: MENU_ICONS.skl,active: isActive("/arsip_skl")},
      {href: "/log_upload_skl",label: "Log Upload SKL",icon: MENU_ICONS.uploadLog,active: isActive("/log_upload_skl")},
    ]},
    {key: "induk", title: "Buku Induk Siswa", icon: "/icons/book-white.svg", items: [
      {label: "Buku Induk",icon: "/icons/book-white.svg",disabled: true},
      {href:"/kleper",label: "Kleper",icon: MENU_ICONS.kleper,active:isActive("/kleper")},
    ]},
  ];


  const sections = [
    ...(isAdminOrSuper ? [{ key: "master", title: "Master Data", items: [
      ...teacherGroups.map(group => ({ group })),
      ...(groups.some(group => group.key === "siswa") ? [{ group: groups.find(group => group.key === "siswa") }] : []),
    ] }] : []),
    ...(gradeGroups.length ? [{ key: "penilaian", title: "Penilaian", items: gradeGroups.map(group => ({ group })) }] : []),
    { key: "arsip", title: "Arsip Akademik", items: groups.filter(group => ![...teacherGroups.map(group => group.key), "siswa", "penilaian"].includes(group.key)).map(group => ({ group })) },
    { key: "administrasi", title: "Administrasi", items: [...(isSuperRole(roleLower) ? [{ link: { href:"/settings/admin-accounts", label:"Daftar Akun Admin", icon:MENU_ICONS.identity, active:isActive("/settings/admin-accounts") } }] : []), { link: {
      label: "Surat Menyurat", icon: "/icons/lock-white.svg", disabled: true,
    } }] },
  ];
  return { groups, sections, isActive, isAdminOrSuper };
}
