import { notFound } from "next/navigation";
import { StudentFilesView } from "@/modules/student-files";
export default function Page({ params }) { const grade = params.tingkat.match(/^kelas_([789])$/)?.[1]; if (!grade) notFound(); return <StudentFilesView initialGrade={grade} />; }
