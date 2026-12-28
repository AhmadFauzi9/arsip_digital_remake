"use client";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Breadcrumb from "@/components/ui/Breadcrumb";
import InfoHint from "@/components/ui/InfoHint";
import StaticField from "@/components/ui/StaticField";
import ClearableInput from "@/components/ui/ClearableInput";
import { MENU_ICONS, menuIconProps } from "@/utils/menuIcons";
import { ACADEMIC_SEMESTERS } from "@/utils/academicPeriod";
import useReportSettingsController from "../controllers/useReportSettingsController";
import ReportImageField from "../components/ReportImageField";
import ReportSettingsPreview from "../components/ReportSettingsPreview";
import { REPORT_SCHOOL_FIELDS, REPORT_PERIOD_FIELDS, REPORT_HEAD_FIELDS, REPORT_SUPPORT_RULES } from "../models/reportSettings";
import "@/styles/master-data.css";
import "@/styles/report-settings.css";

function Fields({ fields, state }) {
  return fields.map(field => <label key={field.key} className={field.wide ? "report-settings-wide" : ""}><span>{field.label}{field.required && " *"}</span><ClearableInput as={field.multiline ? "textarea" : "input"} aria-label={field.label} type={field.multiline ? undefined : field.type || "text"} rows={field.multiline ? 2 : undefined} value={state.form[field.key]} onValueChange={value => state.change(field.key, value)} maxLength={field.maxLength} inputMode={field.inputMode} placeholder={field.placeholder} required={field.required} /></label>);
}
export default function ReportSettingsView() {
  const s = useReportSettingsController();
  const image = (key, label) => <ReportImageField label={label} value={s.form[key]} busy={s.busy} onRead={file => s.readImage(key, file)} onRemove={() => s.change(key, "")} />;
  return <section className="data-page report-settings-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...menuIconProps(MENU_ICONS.reportSettings)} /></span><div><div className="page-heading-title-row"><h1>Pengaturan Raport</h1><span className="page-heading-category">Pengaturan</span><InfoHint label="Informasi Pengaturan Raport" title="Pengaturan Raport">Kop dan identitas kepala berlaku untuk lembaga. Dokumen, batas pengiriman dan kewajiban data pendukung mengikuti tahun/semester aktif. Wali Kelas mengatur NIPY serta tanda tangannya sendiri. Semua masih sementara di frontend.</InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Pengaturan Raport" }]} /></div></header>
    {!s.admin && s.issue ? <section className="data-card"><p className="data-note" role="status">{s.issue}</p></section> : <form onSubmit={s.save} className="report-settings-form data-editor">
      {s.admin ? <div className="report-settings-split"><div className="report-settings-left"><section className="data-card"><h2>Kop Surat Lembaga</h2><div className="report-settings-fields"><Fields fields={REPORT_SCHOOL_FIELDS} state={s} /><div className="report-settings-wide">{image("logoKop", "Logo Kop Raport")}</div></div></section>
        <section className="data-card"><h2>Dokumen & Tanda Tangan</h2><div className="report-settings-fields"><Fields fields={REPORT_PERIOD_FIELDS.slice(0, 1)} state={s} />
          <label htmlFor="report-settings-year"><span>Tahun Pelajaran <InfoHint label="Informasi tahun pelajaran" title="Tahun Pelajaran">Pilihan berasal dari Master Tahun Ajaran. Saat Simpan Pengaturan, tahun dan semester yang dipilih menjadi periode aktif aplikasi yang sama dengan Periode Akademik. Memilih saja belum mengubah periode aktif.</InfoHint></span><select id="report-settings-year" aria-label="Tahun Pelajaran" value={s.selection.yearId} disabled={s.busy} required onChange={event => s.changePeriod("yearId", event.target.value)}>{s.years.map(year => <option key={year.id} value={year.id}>{year.name}</option>)}</select></label>
          <label><span>Semester</span><select aria-label="Semester" value={s.selection.semester} disabled={s.busy} required onChange={event => s.changePeriod("semester", event.target.value)}>{ACADEMIC_SEMESTERS.map(semester => <option key={semester} value={semester}>{semester}</option>)}</select></label>
          <Fields fields={REPORT_PERIOD_FIELDS.slice(1)} state={s} /><Fields fields={REPORT_HEAD_FIELDS} state={s} /><div className="report-settings-wide">{image("ttdKepala", "Tanda Tangan Kepala Madrasah")}</div></div></section>
        <section className="data-card"><div className="report-settings-section-heading"><h2>Kelengkapan Data Pendukung</h2><InfoHint label="Informasi kelengkapan raport" title="Data wajib sebelum cetak">Bagian yang dicentang wajib lengkap sebelum mencetak melalui Cetak Raport atau Leger. Bagian lain boleh kosong. Nilai seluruh mapel aktif tetap wajib terisi; nilai 0 dianggap terisi. Batas pengiriman berlaku sampai akhir tanggal yang dipilih dalam zona waktu WIB.</InfoHint></div><div className="report-settings-rules">{REPORT_SUPPORT_RULES.map(rule => <label key={rule.key}><input type="checkbox" checked={s.form[rule.key]} onChange={event => s.change(rule.key, event.target.checked)} /><span>{rule.label}</span></label>)}</div></section>
      </div><ReportSettingsPreview form={s.form} period={s.period} /></div>
        : <section className="data-card report-settings-wali"><h2>Identitas & Tanda Tangan Wali</h2><div className="report-settings-fields"><StaticField label="Kelas" value={s.classes.map(klass => klass.name).join(", ")} /><StaticField label="Periode" value={`${s.period.year} · ${s.period.semester}`} /><label className="report-settings-wide"><span>NIPY Wali Kelas</span><ClearableInput aria-label="NIPY Wali Kelas" value={s.form.nipy} maxLength={50} onValueChange={value => s.change("nipy", value)} /></label><div className="report-settings-wide">{image("signature", "Tanda Tangan Wali Kelas")}</div></div></section>}
      <div className="report-settings-footer"><button type="submit" className="data-primary" disabled={s.busy}><Icon name="floppy-disk" source="fontawesome" />{s.busy ? "Membaca gambar..." : "Simpan Pengaturan"}</button></div>
    </form>}<p className="data-preview-caption">Pratinjau frontend · Pengaturan berlaku pada Leger dan Cetak Raport selama sesi ini. Belum disimpan ke server.</p>
  </section>;
}
