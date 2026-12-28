"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PrintableRaport from "../../ledger/components/PrintableRaport";

const PAPER_WIDTH = 794;
const SAMPLE_SUBJECTS = [
  { key: "aa", name: "Akidah Akhlak", group: "PAI" },
  { key: "qh", name: "Al-Qur'an Hadits", group: "PAI" },
  { key: "fik", name: "Fikih", group: "PAI" },
  { key: "ski", name: "Sejarah Kebudayaan Islam", group: "PAI" },
  { key: "bar", name: "Bahasa Arab", group: "PAI" },
  { key: "pp", name: "Pendidikan Pancasila", group: "Umum" },
  { key: "bindo", name: "Bahasa Indonesia", group: "Umum" },
  { key: "mtk", name: "Matematika", group: "Umum" },
  { key: "ipa", name: "Ilmu Pengetahuan Alam", group: "Umum" },
  { key: "ips", name: "Ilmu Pengetahuan Sosial", group: "Umum" },
  { key: "bing", name: "Bahasa Inggris", group: "Umum" },
  { key: "pjok", name: "PJOK", group: "Umum" },
  { key: "info", name: "Informatika", group: "Umum" },
  { key: "sbk", name: "Seni Budaya", group: "Umum" },
  { key: "ab", name: "Aswaja / Ke-NU-an", group: "Mulok" },
];

const SAMPLE_STUDENT = {
  id: 0,
  nama: "Aditya Pratama",
  nis: "260001",
  nisn: "0123456789",
  jenisKelamin: "L",
  ranking: 3,
  grades: {
    aa: 84,
    qh: 91,
    fik: 88,
    ski: 85,
    bar: 86,
    pp: 85,
    bindo: 92,
    mtk: 64,
    ipa: 68,
    ips: 96,
    bing: 86,
    pjok: 93,
    info: 100,
    sbk: 90,
    ab: 97,
    nu: 87,
  },
  ekskul: [{ kegiatan: "Pramuka", predikat: "A" }],
  akhlak: { kelakuan: "Baik", kerajinan: "Sangat Baik", kerapian: "Baik" },
  absensi: { sakit: 1, izin: 2, alpa: 0 },
  catatanWali: "Pertahankan prestasi dan semangat belajar.",
};

export default function ReportSettingsPreview({ form, period }) {
  const [body, setBody] = useState(null);
  const frameRef = useRef(null);
  const wrapRef = useRef(null);
  const [height, setHeight] = useState(1120);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) setScale(Math.min(1, width / PAPER_WIDTH));
    };
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    updateScale();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!body) return;
    const update = () => setHeight(Math.max(640, Math.ceil(body.scrollHeight)));
    const observer = new ResizeObserver(update);
    observer.observe(body);
    body.ownerDocument.fonts.ready.then(update);
    update();
    return () => observer.disconnect();
  }, [body]);

  const schoolSettings = {
    ...form,
    tahunAjaran: period.year,
    semester: period.semester,
  };

  return (
    <aside className="data-card report-settings-preview-card" aria-label="Pratinjau langsung raport">
      <div className="report-settings-preview-head">
        <h2>Pratinjau Raport</h2>
        <span>{period.year} · {period.semester}</span>
      </div>
      <div ref={wrapRef} className="report-settings-preview-scroll">
        <div className="report-settings-preview-stage" style={{ height: Math.ceil(height * scale) }}>
          <iframe
            ref={frameRef}
            title="Pratinjau langsung pengaturan raport"
            className="report-settings-preview-frame"
            style={{ width: PAPER_WIDTH, height, transform: `scale(${scale})` }}
            srcDoc={'<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/reports/radister.css"></head><body style="margin:0;padding:12px;background:#f1f5f9"><main id="report-preview-root"></main></body></html>'}
            onLoad={() => setBody(frameRef.current?.contentDocument?.body || null)}
          />
          {body && createPortal(
            <PrintableRaport
              student={SAMPLE_STUDENT}
              schoolSettings={schoolSettings}
              classInfo={{ id: 0, name: "VII A", wali: "Ahmad Fauzi, S.Pd" }}
              parentName="Orang Tua / Wali"
              subjects={SAMPLE_SUBJECTS}
              waliReportSettings={{ 0: { nipy: "198705122015011001" } }}
              totalStudents={22}
            />,
            body.querySelector("#report-preview-root"),
          )}
        </div>
      </div>
    </aside>
  );
}
