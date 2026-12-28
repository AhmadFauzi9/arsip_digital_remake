"use client";
import useArchiveUploadLogs from "@/hooks/useArchiveUploadLogs";
import {usePreviewSession} from "@/modules/auth/context";
import {isAdminRole} from "@/utils/previewRoles";
import {useSklStore} from "./SklProvider";
export default function useSklUploadLogs(){
 const {uploadLogs,setUploadLogs}=useSklStore(),{user}=usePreviewSession();
 return useArchiveUploadLogs({logs:uploadLogs,setLogs:setUploadLogs,title:"Log Upload SKL",entityLabel:"SKL",exportName:"LOG_UPLOAD_SKL",allowed:isAdminRole(user?.role)});
}
