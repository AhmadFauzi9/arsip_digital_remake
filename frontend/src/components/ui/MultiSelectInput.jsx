import Icon from "./Icon";
import "@/styles/components/multi-select-input.css";

export default function MultiSelectInput({ label, options, values, onChange, placeholder = "Tambah...", removeLabel = name => `Lepas ${name}` }) {
  return <div className="ui-multi-select">
    <select aria-label={label} value="" onChange={event => {
      const option = options.find(item => String(item.value) === event.target.value);
      if (option && !option.disabled && !values.includes(option.value)) onChange([...values, option.value]);
    }}><option value="">{placeholder}</option>{options.map(option => <option key={option.value} value={option.value} disabled={option.disabled || values.includes(option.value)}>{option.label}</option>)}</select>
    {values.length > 0 && <div className="ui-multi-values">{values.map(value => {
      const name = options.find(option => option.value === value)?.label || "Data tidak tersedia";
      return <span key={value} className="ui-multi-value"><span>{name}</span><button type="button" aria-label={removeLabel(name)} data-ui-tooltip="Lepas" onClick={() => onChange(values.filter(item => item !== value))}><Icon name="xmark" /></button></span>;
    })}</div>}
  </div>;
}
