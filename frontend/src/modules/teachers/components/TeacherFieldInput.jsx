import ClearableInput from "@/components/ui/ClearableInput";

export default function TeacherFieldInput({ field, value, onChange, today, label = field.label }) {
  if (field.key === "jenis_kelamin") return <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}><option value="">Pilih jenis kelamin</option><option value="L">Laki-laki</option><option value="P">Perempuan</option></select>;
  return <ClearableInput aria-label={label} clearLabel={label} type={field.type || "text"} required={field.required} maxLength={field.maxLength} inputMode={field.inputMode} pattern={field.pattern} placeholder={field.placeholder} max={field.type === "date" ? today : undefined} value={value} onValueChange={onChange} />;
}
