export const INITIAL_BIODATA = Object.freeze({
  nip_niy: "", tempat_lahir: "", tanggal_lahir: "", jenis_kelamin: "", no_hp: "",
});

export { getJakartaDate, validateIdentity as validateBiodata } from "@/utils/identity";

export function getBiodataSummary(biodata, today) {
  const value = biodata.tanggal_lahir;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00Z`) : null;
  const valid = date && !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  return {
    nip: biodata.nip_niy || "Belum diisi",
    birthDate: valid ? new Intl.DateTimeFormat("id-ID", {
      timeZone: "UTC", day: "numeric", month: "long", year: "numeric",
    }).format(date) : "Belum diisi",
    isBirthday: Boolean(valid && today && value <= today && value.slice(5) === today.slice(5)),
  };
}

export function normalizeBiodata(draft) {
  return Object.fromEntries(Object.keys(INITIAL_BIODATA).map(key => [key, draft[key].trim()]));
}

