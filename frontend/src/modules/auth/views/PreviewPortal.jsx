"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PortalLoading from "@/components/ui/PortalLoading";
import { usePreviewSession } from "../context";

export default function PreviewPortal({ children }) {
  const { ready, user } = usePreviewSession(), router = useRouter();
  useEffect(() => { if (ready && !user) router.replace("/login"); }, [ready, user, router]);
  if (!ready || !user) return <PortalLoading />;
  return <div key={user.id}>{children}</div>;
}
