"use client";
import ClearableInput from "@/components/ui/ClearableInput";
import StaticField from "@/components/ui/StaticField";
import Icon from "@/components/ui/Icon";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PasswordField from "@/components/ui/PasswordField";
import StudentFields from "../components/StudentFields";
import useStudentAccount from "../controllers/useStudentAccount";
import { STUDENT_SECTIONS } from "../models/students";
import { studentDisplayName } from "../models/studentAccounts";
import "@/styles/master-data.css";
import "@/styles/students.css";

export default function StudentAccountView() {
  const state = useStudentAccount(), { student, draft } = state;
  if (!student) return <section className="data-card"><p>Akun belum terhubung ke data siswa.</p></section>;
  return <section className="master-data-page student-account-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon name="user" /></span><div><h1>Profil Saya</h1><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Profil Saya" }]} /></div></header>
    <section className="data-card"><h2>{studentDisplayName(student)}</h2><div className="data-detail-grid"><StaticField label="NIS" value={student.nis} /><StaticField label="NISN" value={student.nisn} /></div></section>
    <form className="data-card data-editor" aria-label="Pengaturan Akun Siswa" noValidate onSubmit={state.save}><h2>Pengaturan Akun</h2><div className="data-form-grid">
      <label>Username<ClearableInput aria-label="Username siswa" value={draft.username} maxLength={40} autoComplete="username" onValueChange={value => state.change("username", value)} /></label>
      <PasswordField label="Password Saat Ini" value={draft.password} onValueChange={value => state.change("password", value)} />
      <PasswordField label="Password Baru" value={draft.next} onValueChange={value => state.change("next", value)} />
      <PasswordField label="Konfirmasi Password Baru" value={draft.confirm} onValueChange={value => state.change("confirm", value)} />
    </div><p className="data-note">Password baru opsional, 8–72 karakter. Perubahan berlaku pada login dummy selama tab tidak dimuat ulang. Gunakan sandi contoh.</p><div className="student-account-actions"><button type="submit" className="data-primary">Simpan Akun</button></div></form>
    <section className="data-card"><h2>Biodata Saya</h2><nav className="student-sections" aria-label="Bagian biodata siswa">{STUDENT_SECTIONS.map(section => <button type="button" key={section.id} aria-pressed={state.section === section.id} onClick={() => state.setSection(section.id)}>{section.label}</button>)}</nav><StudentFields row={student} section={state.section} master={state.master} fieldRules={state.fieldRules} readOnly /><p className="data-note">Biodata ini sama dengan Data Siswa. Pengisian mandiri dan koordinasi kelengkapan belum diaktifkan.</p></section>
  </section>;
}
