"use client";

// Exclusive sample categories sum to 169; replace data when detailed counts exist.
import { BERKAS_DEMO_DATA } from "../models/dashboard";

export default function BerkasCompleteness({ data = BERKAS_DEMO_DATA }) {
  const total = data.categories.reduce((sum, item) => sum + item.count, 0);
  const complete = data.categories.find(item => item.label === "Lengkap")?.count ?? 0;
  const percent = total > 0 ? Math.round(complete / total * 100) : null;
  let offset = 0;
  const stops = data.categories.map(item => {
    const start = offset;
    offset += total > 0 ? item.count / total * 100 : 0;
    return `${item.color} ${start}% ${offset}%`;
  });
  return <section className="overview-panel overview-berkas" aria-labelledby="overview-berkas-heading">
    <div className="overview-raport-heading">
      <h2 id="overview-berkas-heading">Distribusi &amp; Kelengkapan Berkas Siswa</h2>
      {data.source === "demo" && <span className="overview-demo-badge">Data contoh</span>}
    </div>
    <div className="overview-donut-layout">
      <div className="overview-donut" style={{ background: total > 0 ? `conic-gradient(${stops.join(", ")})` : "#e4eaf0" }} role="img" aria-label={`${percent ?? 0}% berkas lengkap dari ${total} siswa${data.source === "demo" ? " (data contoh)" : ""}`}>
        <strong>{percent === null ? "—" : `${percent}%`}</strong>
      </div>
      <ul className="overview-legend">
        {data.categories.map(item => <li key={item.label}><i style={{ background: item.color }} /><span>{item.label} <b style={{ color: item.color }}>{item.count}</b></span></li>)}
      </ul>
    </div>
  </section>;
}
