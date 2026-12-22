export function validatePreviewUsername(username, accounts, id) {
  if (!/^[a-zA-Z0-9._-]{3,40}$/.test(username.trim())) return "Username 3–40 karakter: huruf, angka, titik, garis bawah atau tanda hubung.";
  if (accounts.some(account => account.id !== id && account.username.toLowerCase() === username.trim().toLowerCase())) return "Username sudah digunakan akun lain.";
  return "";
}
export function validateStudentAccountChange(draft, account, accounts) {
  const issue = validatePreviewUsername(draft.username, accounts, account.id);
  if (issue) return issue;
  if (draft.password !== account.password) return "Password saat ini tidak sesuai.";
  if (draft.next !== draft.confirm) return "Konfirmasi password baru tidak sama.";
  if (draft.next && (draft.next.length < 8 || draft.next.length > 72)) return "Sandi dummy harus 8–72 karakter.";
  return "";
}
export function validateAdminAccount(draft, accounts, id) {
  if (!draft.nama.trim() || draft.nama.trim().length > 150) return "Nama wajib diisi, maksimal 150 karakter.";
  const issue = validatePreviewUsername(draft.username, accounts, id);
  if (issue) return issue;
  if ((!id || draft.password) && (draft.password.length < 8 || draft.password.length > 72)) return "Sandi dummy harus 8–72 karakter.";
  return "";
}
