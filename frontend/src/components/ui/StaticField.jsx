import "@/styles/components/static-field.css";

export default function StaticField({ label, value, className = "" }) {
  return <dl className={`ui-static-field ${className}`}><dt>{label}</dt><dd>{value || "—"}</dd></dl>;
}
