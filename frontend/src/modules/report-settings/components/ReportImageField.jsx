/* eslint-disable @next/next/no-img-element */
import { useId } from "react";
import { REPORT_IMAGE_TYPES } from "../models/reportSettings";

export default function ReportImageField({ label, value, busy, onRead, onRemove }) {
  const id = useId();
  return <div className="report-settings-image ui-inset"><label htmlFor={id}>{label}<span>PNG, JPEG, WebP · maks. 1 MB</span></label>
    <input id={id} className="ui-file-input" type="file" accept={REPORT_IMAGE_TYPES.join(",")} aria-label={label} disabled={busy} onChange={event => { onRead(event.target.files[0]); event.target.value = ""; }} />
    {value && <div className="report-settings-image-preview"><img src={value} alt={`Pratinjau ${label.toLowerCase()}`} /><button type="button" className="data-secondary" disabled={busy} onClick={onRemove}>Hapus gambar</button></div>}
  </div>;
}
