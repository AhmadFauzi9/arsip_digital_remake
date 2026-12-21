import Avatar from "@/components/ui/Avatar";

export default function CoordinatorTeacher({ teacher, compact = false }) {
  return <div className={"coordinator-member" + (compact ? " is-compact" : "")}>
    <Avatar name={teacher.nama} size={28} className="coordinator-avatar" />
    <span><strong data-ui-tooltip={compact ? teacher.nama : undefined}>{teacher.nama}</strong>
      {!compact && <small>NIP / NIY: {teacher.nip_niy || "Belum diisi"}{!teacher.active ? " · Akun nonaktif" : ""}</small>}
    </span>
  </div>;
}
