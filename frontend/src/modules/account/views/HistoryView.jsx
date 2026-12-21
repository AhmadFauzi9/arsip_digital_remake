"use client";
import ClearableInput from "@/components/ui/ClearableInput";
import AccountLayout from "../components/AccountLayout";
import OutlineIcon from "@/components/ui/OutlineIcon";
import useActivityController from "../controllers/useActivityController";
import { ACTIVITY_LABELS, formatAccountTime } from "../models/account";
import { ACTIVITY_CATEGORIES, activityCategory } from "../models/activity";
import "@/styles/account-activity.css";

export default function HistoryView() {
  const state = useActivityController();
  return <AccountLayout title="Aktivitas Akun" kind="history">
    <section className="account-card activity-history" aria-label="Riwayat aktivitas akun">
      <div className="activity-heading"><h2>Riwayat <span>{state.totalActivity}</span></h2><span className="activity-preview">Pratinjau</span></div>
      <div className="activity-toolbar">
        <label className="activity-search ui-focus-shell"><span className="sr-only">Cari aktivitas</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>
          <ClearableInput type="search" placeholder="Cari aktivitas..." value={state.query} onValueChange={value => state.setQuery(value)} />
        </label>
        <div className="activity-filters">
          <select aria-label="Jenis aktivitas" value={state.category} onChange={event => state.setCategory(event.target.value)}>{ACTIVITY_CATEGORIES.map(item => <option key={item.value} value={item.value}>{item.value === "all" ? "Semua jenis" : item.label}</option>)}</select>
          <select aria-label="Sumber catatan" value={state.source} onChange={event => state.setSource(event.target.value)}><option value="all">Semua sumber</option><option>Data contoh</option><option>Simulasi frontend</option></select>
          {state.hasFilters && <button type="button" className="activity-reset" onClick={state.reset}>Reset</button>}
        </div>
      </div>
      <div className="account-table-wrap activity-table-wrap">
        <table className="activity-table">
          <thead><tr><th scope="col">Aktivitas</th><th scope="col">Waktu <span className="activity-zone">WIB</span></th><th scope="col">Sumber</th></tr></thead>
          <tbody>{state.rows.map(row => {
            const category = activityCategory(row.action);
            return <tr key={row.id}>
              <td><div className="activity-event"><OutlineIcon name={category === "profile" ? "user" : category === "security" ? "shield-halved" : "clock-rotate-left"} /><span>{ACTIVITY_LABELS[row.action] || "Aktivitas akun"}</span></div></td>
              <td><time dateTime={row.time}>{formatAccountTime(row.time)}</time></td>
              <td><span className={"activity-source " + (row.result === "Simulasi frontend" ? "is-simulated" : "")}><i aria-hidden="true"/>{row.result}</span></td>
            </tr>;
          })}</tbody>
        </table>
        {!state.rows.length && <div className="activity-empty"><OutlineIcon name="clock-rotate-left" /><p>{state.hasFilters ? "Tidak ada aktivitas yang cocok." : "Belum ada aktivitas."}</p>{state.hasFilters && <button type="button" onClick={state.reset}>Hapus filter</button>}</div>}
      </div>
      <footer className="activity-pagination">
        <div><select aria-label="Baris per halaman" value={state.pageSize} onChange={event => state.setPageSize(event.target.value)}>{[5, 10, 25].map(size => <option key={size}>{size}</option>)}</select><span role="status">{state.total ? state.start + 1 : 0}&ndash;{Math.min(state.start + state.pageSize, state.total)} dari {state.total}</span></div>
        <nav aria-label="Halaman riwayat aktivitas"><button type="button" onClick={state.previous} disabled={state.currentPage === 1} aria-label="Halaman sebelumnya">&lsaquo;</button><span>{state.currentPage} / {state.pages}</span><button type="button" onClick={state.next} disabled={state.currentPage === state.pages} aria-label="Halaman berikutnya">&rsaquo;</button></nav>
      </footer>
    </section>
    <details className="activity-about"><summary>Tentang riwayat ini</summary><p>Catatan contoh dan simulasi hanya tersimpan sementara. Password, foto, email dan kode keamanan tidak dicatat. Reload atau logout mengembalikan data awal.</p></details>
  </AccountLayout>;
}
