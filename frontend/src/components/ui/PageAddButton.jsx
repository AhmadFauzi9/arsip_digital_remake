import Icon from "./Icon";

export default function PageAddButton({ label, onClick }) {
  return <button type="button" className="ui-page-add" aria-label={label} data-ui-tooltip={label} onClick={onClick}><Icon name="plus" source="fontawesome" /><span>{label}</span></button>;
}
