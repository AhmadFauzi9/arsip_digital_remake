"use client";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import FilterSelect from "@/components/ui/FilterSelect";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import useStudentFieldRules from "../controllers/useStudentFieldRules";
import { STUDENT_SECTIONS, STUDENT_REQUIRED_CONDITIONS } from "../models/students";
import "@/styles/master-data.css";
import "@/styles/student-field-rules.css";

export default function StudentFieldRulesView() {
  const state = useStudentFieldRules();
  if (!state.allowed) return <section className="data-card"><h1>Halaman khusus Admin</h1><p className="data-note">Master Data Siswa tersedia untuk Admin/Superuser.</p><Link href="/home">Kembali ke Dashboard</Link></section>;
  return <section className="master-data-page student-rules-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon name="address-card" /></span><div><div className="page-heading-title-row"><h1>Master Data Siswa</h1><span className="page-heading-category">Pengaturan</span><InfoHint label="Informasi aturan biodata siswa" title="Wajib atau opsional"><p>Aktifkan untuk mewajibkan isian. Aturan berlaku setelah Simpan pada tambah/edit dan impor Excel. Isian opsional tetap diperiksa formatnya jika diisi.</p><p>Kelas dan data keluar mengikuti kondisi status yang tertulis. Data lama tidak dihapus atau diubah otomatis. Foto wajib akan menolak impor karena Excel tidak menyertakan foto.</p><p>Pengaturan hanya di memori, bertahan saat logout/login internal dan kembali ke bawaan saat reload.</p></InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Master Data Siswa" }]} /></div></header>
    <form className="data-card" aria-label="Aturan Biodata Siswa" onSubmit={state.save}>
      <div className="student-rules-heading"><h2>Kewajiban Isian</h2><span aria-live="polite">{state.requiredCount} wajib · {state.total - state.requiredCount} opsional</span></div>
      <div className="student-rules-tools"><label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari isian biodata" placeholder="Cari nama isian..." value={state.query} onValueChange={state.setQuery} /></label><FilterSelect aria-label="Bagian biodata" value={state.category} onChange={event => state.setCategory(event.target.value)}><option value="">Semua bagian</option>{STUDENT_SECTIONS.map(section => <option key={section.id} value={section.id}>{section.label}</option>)}</FilterSelect></div>
      <div className="student-rules-groups">{state.groups.map(section => <section key={section.id} className="student-rules-section ui-inset"><h3>{section.label}</h3>{section.fields.map(field => <label key={field.key} className="student-rule"><span><strong>{field.label}</strong>{field.requiredWhen && <small>{STUDENT_REQUIRED_CONDITIONS[field.requiredWhen]}</small>}</span><span className="student-rule-control"><small>{state.draft[field.key] ? "Wajib" : "Opsional"}</small><input type="checkbox" role="switch" aria-label={`Wajib ${field.label}`} checked={state.draft[field.key]} onChange={() => state.toggle(field.key)} /></span></label>)}</section>)}{!state.groups.length && <p className="data-note">Isian tidak ditemukan. Ubah pencarian atau bagian.</p>}</div>
      <footer className="student-rules-footer"><button type="button" className="data-secondary" onClick={state.defaults}>Gunakan Bawaan</button><div><button type="button" className="data-secondary" disabled={!state.dirty} onClick={state.cancel}>Batal</button><button type="submit" className="data-primary" disabled={!state.dirty}><Icon name="floppy-disk" />Simpan</button></div></footer>
    </form>
  </section>;
}
