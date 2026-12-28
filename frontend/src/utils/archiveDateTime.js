export function formatArchiveDate(value) {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "medium", timeZone: "Asia/Jakarta" }).format(new Date(value)) + " WIB";
}
export function archiveDateParts(value) {
  const parts = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(value));
  return Object.fromEntries(parts.filter(p => ["year","month","day"].includes(p.type)).map(p => [p.type, p.value]));
}
