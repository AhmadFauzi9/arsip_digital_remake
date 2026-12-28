"use client";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import PageAddButton from "@/components/ui/PageAddButton";
import { MENU_ICONS, menuIconProps } from "@/utils/menuIcons";
import SubjectDialog from "../components/SubjectDialog";
import useSubjectsController from "../controllers/useSubjectsController";
import "@/styles/master-data.css";
import "@/styles/subjects.css";
export default function SubjectsView() {
  const state = useSubjectsController();
  if (!state.allowed) return <section className="data-card"><h1>Halaman khusus Admin</h1><p className="data-note">Mata Pelajaran tersedia untuk Admin dan Superuser.</p><Link href="/home">Kembali ke Dashboard</Link></section>;
  const parents = new Map(state.rows.map(row => [row.id, row.code]));
  return <section className="master-data-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...menuIconProps(MENU_ICONS.subjectMaster)} /></span><div><div className="page-heading-title-row"><h1>Mata Pelajaran</h1><span className="page-heading-category">Pengaturan</span><InfoHint label="Informasi mata pelajaran" title="Induk dan submapel"><p>Centang induk untuk satu kolom di Leger, atau submapel untuk kolom terpisah. Mengaktifkan induk menonaktifkan anaknya, dan sebaliknya. Leger belum diimplementasikan pada pratinjau ini.</p><p>Hapus menyembunyikan mapel dari daftar sambil mempertahankan identitas untuk tugas/riwayat lama. Semua perubahan masih memori frontend.</p></InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: MENU_ICONS.home }, { label: "Pengaturan" }, { label: "Mata Pelajaran" }]} /></div><PageAddButton label="Tambah Mata Pelajaran" onClick={() => state.open("add")} /></header>
    <section className="data-card" aria-labelledby="subjects-heading"><h2 id="subjects-heading" className="subjects-caption">Daftar Mata Pelajaran ({state.activeCount} aktif dari {state.rows.length} mapel)</h2>
    <div className="data-table-scroll subjects-scroll" role="region" aria-label="Tabel mata pelajaran" tabIndex={0}><table className="data-table subjects-table"><thead><tr>{["No", "Kode", "Induk Mapel", "Mata Pelajaran", "Urutan", "Status", "Aksi"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{state.rows.map((row, i) => <tr key={row.id}><td>{i + 1}</td><td>{row.code}</td><td>{parents.get(row.parentId) || "–"}</td><td>{row.name}</td><td>{i + 1}</td><td><label className="subjects-active-check"><input type="checkbox" aria-label={"Aktifkan " + row.name + " di Leger"} checked={row.active} onChange={event => state.toggle(row, event.target.checked)} />{row.active ? "Aktif" : "Nonaktif"}</label></td><td><div className="subjects-row-actions">
      <button type="button" aria-label={"Pindah " + row.code + " ke atas"} data-ui-tooltip="Pindah ke atas" disabled={i === 0} onClick={() => state.move(row, -1)}><Icon name="arrow-up" source="fontawesome" /></button>
      <button type="button" aria-label={"Pindah " + row.code + " ke bawah"} data-ui-tooltip="Pindah ke bawah" disabled={i === state.rows.length - 1} onClick={() => state.move(row, 1)}><Icon name="arrow-down" source="fontawesome" /></button>
      <button type="button" className="edit" aria-label={"Edit " + row.code} data-ui-tooltip="Edit mata pelajaran" onClick={() => state.open("edit", row)}><Icon name="pen" source="fontawesome" /></button>
      <button type="button" className="delete" aria-label={"Hapus " + row.code} data-ui-tooltip="Hapus mata pelajaran" onClick={() => state.open("delete", row)}><Icon name="trash" source="fontawesome" /></button>
    </div></td></tr>)}{!state.rows.length && <tr><td colSpan={7} className="subjects-empty">Belum ada mata pelajaran.</td></tr>}</tbody></table></div>
    </section><p className="data-preview-caption">Data awal contoh · Perubahan sementara · Leger belum tersedia.</p><SubjectDialog state={state} />
  </section>;
}
