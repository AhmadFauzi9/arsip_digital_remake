import { notFound } from "next/navigation";
import { StudentFilesView } from "@/modules/student-files";
export default function Page({ params }) {
  const year = params.tahun.replace(/-/g, "/");
  if (!/^\d{4}\/\d{4}$/.test(year) || Number(year.slice(5)) !== Number(year.slice(0, 4)) + 1) notFound();
  return <StudentFilesView key={year} archiveYear={year} />;
}
