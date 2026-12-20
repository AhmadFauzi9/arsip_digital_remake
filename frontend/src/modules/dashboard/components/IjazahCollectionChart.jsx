"use client";

// Presentation-only sample. Supply data from the collection endpoint when ready.
import { IJAZAH_COLLECTION_DEMO_DATA } from "../models/dashboard";

export default function IjazahCollectionChart({ data = IJAZAH_COLLECTION_DEMO_DATA }) {
  const maximum = Math.max(data.axisMax ?? 0, ...data.categories.map(item => item.count), 20);
  const plotLeft = 26, plotWidth = 280;
  const chartTitle = `Status Pengambilan Ijazah${data.source === "demo" ? " (data contoh)" : ""}: ${data.categories.map(item => `${item.label} ${item.count}`).join(", ")}`;
  return <section className="overview-panel overview-collection" aria-labelledby="overview-collection-heading">
    <div className="overview-raport-heading">
      <h2 id="overview-collection-heading">Status Pengambilan Ijazah</h2>
      {data.source === "demo" && <span className="overview-demo-badge">Data contoh</span>}
    </div>
    <div className="overview-collection-chart">
      <svg viewBox="0 0 320 124" role="img" aria-labelledby="overview-collection-title">
        <title id="overview-collection-title">{chartTitle}</title>
        {Array.from({ length: 11 }, (_, index) => {
          const x = plotLeft + index / 10 * plotWidth;
          return <g key={index}>
            <line x1={x} x2={x} y1="8" y2="94" stroke="#cbd5df" strokeDasharray="2 2" />
            <text x={x} y="110" textAnchor="middle" fill="#64748b" fontSize="8">{Math.round(index / 10 * maximum)}</text>
          </g>;
        })}
        <line x1={plotLeft} x2={plotLeft + plotWidth} y1="94" y2="94" stroke="#cbd5df" />
        <text transform="translate(15 51) rotate(-90)" textAnchor="middle" fill="#64748b" fontSize="10">Ijazah</text>
        {data.categories.map((item, index) => {
          const width = item.count / maximum * plotWidth;
          const y = 18 + index * 24;
          return <g key={item.label}>
            <rect x={plotLeft} y={y} width={width} height="17" rx="8.5" fill={item.color} />
            <text x={width >= 24 ? plotLeft + width / 2 : plotLeft + width + 5} y={y + 11.5} textAnchor={width >= 24 ? "middle" : "start"} fill={width >= 24 ? "#fff" : "#475569"} fontSize="8" fontWeight="600">{item.count}</text>
          </g>;
        })}
      </svg>
      <ul className="overview-collection-legend">{data.categories.map(item => <li key={item.label}><i style={{ background: item.color }} />{item.label}</li>)}</ul>
    </div>
  </section>;
}
