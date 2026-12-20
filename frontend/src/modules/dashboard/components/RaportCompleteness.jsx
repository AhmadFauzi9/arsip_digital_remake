"use client";

// Temporary presentation data. Replace the data prop when real statistics exist.
// These percentages are never written to student records or archive metadata.
import { RAPORT_DEMO_DATA } from "../models/dashboard";

export default function RaportCompleteness({ data = RAPORT_DEMO_DATA }) {
  return <section className="overview-panel overview-raport" aria-labelledby="overview-raport-heading">
    <div className="overview-raport-heading">
      <h2 id="overview-raport-heading">Kelengkapan Arsip Raport STS &amp; SAS</h2>
      {data.source === "demo" && <span className="overview-demo-badge">Data contoh</span>}
    </div>
    <div className="overview-raport-rows">
      {data.rows.map(row => {
        const label = row.sts === null ? `Raport SAS ${row.semester}` : `Raport STS ${row.semester} / SAS ${row.semester}`;
        return <div className="overview-raport-row" key={row.semester}>
          <span className="overview-raport-label">
            {row.sts !== null && <><span style={{ color: row.color }}>Raport STS {row.semester}</span><span className="overview-raport-separator"> / </span></>}
            <span style={{ color: row.darkColor }}>{row.sts === null ? "Raport " : ""}SAS {row.semester}</span>
          </span>
          <div className="overview-raport-track" role="group" aria-label={label}>
            {[["STS", row.sts, row.color], ["SAS", row.sas, row.darkColor]].filter(([, value]) => value !== null).map(([type, value, color]) => <span key={type} className="overview-raport-segment" style={{ width: `${row.sts === null ? value : value / 2}%`, background: color }} role="progressbar" aria-label={`Raport ${type} ${row.semester}${data.source === "demo" ? " (data contoh)" : ""}`} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
              {value}%
            </span>)}
          </div>
        </div>;
      })}
    </div>
  </section>;
}
