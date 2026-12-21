import "@/styles/components/page-size-select.css";

export default function PageSizeSelect({ value, sizes, onChange, includeAll = false, label = "Baris per halaman" }) {
  return <select className="ui-page-size-select" aria-label={label} value={value} onChange={event => onChange(event.target.value)}>
    {sizes.map(size => <option key={size} value={size}>{size}</option>)}
    {includeAll && <option value="all">Semua</option>}
  </select>;
}
