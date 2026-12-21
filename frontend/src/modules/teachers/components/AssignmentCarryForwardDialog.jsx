import FormDialog from "@/components/ui/FormDialog";
import InfoHint from "@/components/ui/InfoHint";

export default function AssignmentCarryForwardDialog({ state }) {
  const { draft, plan } = state;
  return <FormDialog title="Salin ke Tahun Aktif" subtitle={`${draft.sourceYear} → ${draft.targetYear}`} className="assignment-copy-dialog" onClose={state.close} footer={<>
    <button type="button" onClick={state.close}>Batal</button><button type="button" className="data-primary" onClick={state.save}>Salin Penugasan</button>
  </>}>
    <div className="assignment-copy-context"><span>{plan.wali.length + plan.coordinator.length} penugasan siap disalin</span><InfoHint label="Informasi penyalinan penugasan" title="Lanjutkan penugasan"><p>Centang wali kelas atau jabatan yang tetap berlaku. Data sumber tetap utuh. Penugasan yang sudah ada, konflik, atau guru nonaktif tidak disalin. Perubahan berikutnya melalui Wali Kelas/Koordinator.</p><p>Data masih sementara di memori frontend.</p></InfoHint></div>
    <div className="assignment-copy-controls"><button type="button" onClick={state.selectAvailable}>Pilih yang tersedia</button><button type="button" onClick={state.clear}>Kosongkan pilihan</button></div>
    <div className="assignment-copy-list">{plan.entries.map(row => <label key={row.id} className={`assignment-copy-item ${row.reason ? "has-issue" : ""}`}>
      <input type="checkbox" aria-label={`Salin ${row.teacherName} ${row.label}`} checked={row.checked} disabled={row.blocked && !row.checked} onChange={() => state.toggle(row.id)} />
      <span><strong>{row.teacherName}</strong><span className="assignment-copy-kind">{row.kind === "wali" ? "Wali Kelas" : "Jabatan / Koordinator"}</span><span>{row.label}</span>{row.reason && <small>{row.reason}</small>}</span>
    </label>)}</div>
  </FormDialog>;
}
