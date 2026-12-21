import Icon from "@/components/ui/Icon";

export default function MasterRowActions({ state, row }) {
  const blocked = Boolean(state.editingId);
  return <div className="master-settings-row-actions">
    {state.kind === "tahun" && <button type="button" className="master-settings-control master-icon-action activate" aria-label={`Aktifkan ${row.name}`} data-ui-tooltip={row.id === state.activeYearId ? "Tahun ajaran sudah aktif" : "Aktifkan"} disabled={blocked || row.id === state.activeYearId} onClick={() => state.openDialog("activate", row)}><Icon name="circle-check" /></button>}
    <button type="button" className="master-settings-control master-icon-action edit" aria-label={`Edit ${row.name}`} data-ui-tooltip="Edit" disabled={blocked} onClick={() => state.openForm(row)}><Icon name="pen-to-square" /></button>
    <button type="button" className="master-settings-control master-icon-action delete" aria-label={`Hapus ${row.name}`} data-ui-tooltip="Hapus" disabled={blocked} onClick={() => state.openDialog("delete", row)}><Icon name="trash-can" /></button>
  </div>;
}
