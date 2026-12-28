"use client";
import ArchiveUploadLogsPage from "@/components/ui/ArchiveUploadLogsPage";
import useDiplomaUploadLogs from "../controllers/useDiplomaUploadLogs";
export default function DiplomaUploadLogsView(){return <ArchiveUploadLogsPage state={useDiplomaUploadLogs()} title="Log Upload Ijazah" entityLabel="ijazah"/>;}
