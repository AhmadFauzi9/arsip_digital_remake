import { ACTIVITY_LABELS } from "./account";

export const ACTIVITY_CATEGORIES = [
  { value: "all", label: "Semua aktivitas" },
  { value: "profile", label: "Profil" },
  { value: "security", label: "Keamanan" },
  { value: "session", label: "Akses & sesi" },
];

export function activityCategory(action) {
  if (["PROFILE_UPDATED", "BIODATA_UPDATED"].includes(action)) return "profile";
  if (["LOGIN", "LOGOUT", "OTHER_SESSIONS_REVOKED"].includes(action)) return "session";
  return "security";
}

export function filterActivity(rows, { query, category, source }) {
  const search = query.trim().toLocaleLowerCase("id-ID");
  return rows.filter(row =>
    (category === "all" || activityCategory(row.action) === category) &&
    (source === "all" || row.result === source) &&
    (!search || `${ACTIVITY_LABELS[row.action] || "Aktivitas akun"} ${row.result}`.toLocaleLowerCase("id-ID").includes(search))
  ).slice().sort((a, b) => new Date(b.time) - new Date(a.time));
}
