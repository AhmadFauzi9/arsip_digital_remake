"use client";
import useArchiveUploadLogs from "@/hooks/useArchiveUploadLogs";
import {usePreviewSession} from "@/modules/auth/context";
import {isAdminRole} from "@/utils/previewRoles";
import {useDiplomas} from "./DiplomasProvider";
export default function useDiplomaUploadLogs(){const {uploadLogs,setUploadLogs}=useDiplomas(),{user}=usePreviewSession();return useArchiveUploadLogs({allowed:isAdminRole(user?.role),logs:uploadLogs,setLogs:setUploadLogs,title:"Log Upload Ijazah",entityLabel:"ijazah",exportName:"LOG_UPLOAD_IJAZAH"});}
