"use client";
import ArchiveUploadLogsPage from "@/components/ui/ArchiveUploadLogsPage";
import useSklUploadLogs from "../controllers/useSklUploadLogs";
export default function SklUploadLogsView(){return <ArchiveUploadLogsPage state={useSklUploadLogs()} title="Log Upload SKL" entityLabel="SKL"/>;}
