import { downloadBlob } from "./blobDownload";

export function downloadWorkbook(buffer, filename) {
  const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  downloadBlob(blob, `${filename.replace(/\.xlsx$/i, "").replace(/[^a-zA-Z0-9_-]/g, "_") || "DATA_GURU"}.xlsx`);
}
