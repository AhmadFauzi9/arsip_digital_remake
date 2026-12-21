export function nativeValidationMessage(control) {
  const label = control.labels?.[0]?.cloneNode(true);
  label?.querySelectorAll("input,select,textarea,button,svg,[aria-hidden='true'],.icon-mask").forEach(node => node.remove());
  const name = (control.getAttribute("aria-label") || label?.textContent || control.getAttribute("placeholder") || "Kolom ini").replace(/\s+/g, " ").trim();
  const validity = control.validity;
  if (validity.valueMissing) return `${name} wajib diisi.`;
  if (validity.typeMismatch && control.type === "email") return `${name} harus menggunakan format email yang valid.`;
  if (validity.tooShort) return `${name} minimal ${control.minLength} karakter.`;
  if (validity.tooLong) return `${name} maksimal ${control.maxLength} karakter.`;
  if (validity.rangeOverflow) return `${name} tidak boleh melewati ${control.max}.`;
  if (validity.rangeUnderflow) return `${name} tidak boleh kurang dari ${control.min}.`;
  return `${name} belum sesuai. Periksa kembali isian Anda.`;
}
