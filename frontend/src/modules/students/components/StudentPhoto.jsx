import { useRef } from "react";
import Image from "next/image";
import useObjectUrl from "@/hooks/useObjectUrl";
import Icon from "@/components/ui/Icon";

export default function StudentPhoto({ label, file, onChange, required = false }) {
  const url = useObjectUrl(file), input = useRef(null);
  function choose(event) {
    const next = event.target.files?.[0]; event.target.value = "";
    if (!next) return;
    onChange(next);
  }
  return <section className="student-photo ui-inset"><h3>{label}{required ? " *" : ""}</h3><div className="student-photo-preview">{url ? <Image src={url} alt={label} width={90} height={120} unoptimized /> : <><Icon name="user" /><small>3 × 4</small></>}</div>{onChange && <><input ref={input} type="file" accept="image/jpeg,image/png,image/webp" aria-label={`Pilih ${label.toLowerCase()}`} aria-required={required} className="sr-only" onChange={choose} /><button type="button" className="data-secondary" onClick={() => input.current.click()}>{file ? "Ganti Foto" : "Pilih Foto"}</button>{file && <button type="button" className="data-reset" onClick={() => onChange(null)}>Hapus Foto</button>}</>}</section>;
}
