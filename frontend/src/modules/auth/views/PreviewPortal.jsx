"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePreviewSession } from "../context";

export default function PreviewPortal({ children }) {
  const { ready, user } = usePreviewSession(), router = useRouter();
  useEffect(() => { if (ready && !user) router.replace("/login"); }, [ready, user, router]);
  if (!ready || !user) return <p className="p-6 text-sm" role="status">Menyiapkan portal pratinjau…</p>;
  return <div key={user.id}>{children}</div>;
}
