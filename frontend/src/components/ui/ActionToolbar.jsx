import Icon from "./Icon";
import RowActionMenu from "./RowActionMenu";
import "@/styles/components/action-toolbar.css";

const ACTION_ORDER = { edit: 1, import: 2, export: 3, delete: 5 };
const ACTION_LABELS = { edit: "Edit Terpilih", import: "Impor Excel", export: "Ekspor Excel", delete: "Hapus Terpilih" };

// Tambah berada di header halaman; Hapus tetap terakhir pada aksi tabel.
export default function ActionToolbar({ label, actions }) {
  const orderedActions = actions.map(action => ({ ...action, label: action.label || ACTION_LABELS[action.id] })).sort((a, b) => (ACTION_ORDER[a.id] ?? 4) - (ACTION_ORDER[b.id] ?? 4));
  return <div className="ui-action-toolbar" role="group" aria-label={label}>
    {orderedActions.map(({ id, label: actionLabel, tooltip = actionLabel, icon, iconSource = "fontawesome", tone = id, onClick, disabled }) =>
      <button key={id} type="button" className="ui-toolbar-action" data-action={tone} aria-label={actionLabel} data-ui-tooltip={tooltip} disabled={disabled} onClick={onClick}>
        <Icon name={icon} source={iconSource} />
      </button>)}
    <div className="ui-action-toolbar-compact"><RowActionMenu label={label} menuWidth={164} iconSource="fontawesome" items={orderedActions.map(action => ({ label: action.label, icon: action.icon, iconSource: action.iconSource, disabled: action.disabled, danger: action.id === "delete", onSelect: action.onClick }))} /></div>
  </div>;
}
