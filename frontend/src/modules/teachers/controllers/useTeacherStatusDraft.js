"use client";
import { useState } from "react";
import { getJakartaDate } from "@/utils/identity";

export default function useTeacherStatusDraft() {
  const [draft, setDraft] = useState(() => ({ date: getJakartaDate(), reason: "" }));
  return { draft, today: getJakartaDate(), change: (key, value) => setDraft(old => ({ ...old, [key]: value })) };
}
