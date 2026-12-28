import {archiveDescriptionTone} from "@/utils/archiveDocuments";
import "@/styles/components/archive-description-badge.css";
export default function ArchiveDescriptionBadge({value,tone}){return <span className="ui-archive-description" data-tone={tone||archiveDescriptionTone(value)}>{value||"—"}</span>;}
