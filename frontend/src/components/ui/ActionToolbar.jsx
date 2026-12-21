import Icon from "./Icon";
import "@/styles/components/action-toolbar.css";

const ACTION_ORDER = { add: 0, edit: 1, import: 2, export: 3, delete: 5 };

// Tambah selalu pertama; aksi khusus mendahului Hapus yang selalu terakhir.
export default function ActionToolbar({ label, actions }) {
  const orderedActions = [...actions].sort((a, b) => (ACTION_ORDER[a.id] ?? 4) - (ACTION_ORDER[b.id] ?? 4));
  return <div className="ui-action-toolbar" role="group" aria-label={label}>
    {orderedActions.map(({ id, label: actionLabel, tooltip = actionLabel, icon, tone = id, onClick, disabled }) =>
      <button key={id} type="button" data-action={tone} aria-label={actionLabel} data-ui-tooltip={tooltip} disabled={disabled} onClick={onClick}>
        <Icon name={icon} source="fontawesome" />
      </button>)}
  </div>;
}
