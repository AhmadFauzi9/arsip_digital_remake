import { ReportSettingsProvider } from "@/modules/report-settings";
import { GradeSubmissionsProvider } from "@/modules/grade-submissions";
import { StudentFilesMasterReferences } from "@/modules/student-files";
import { SubjectsProvider } from "@/modules/subjects";
import { SklProvider } from "@/modules/skl";
import { DiplomasProvider } from "@/modules/diplomas";
import { DashboardShell } from "@/modules/shell";
import { AccessProvider } from "@/modules/access";
import { AccountProvider } from "@/modules/account";
import { MasterDataProvider } from "@/modules/master";
import { TeachersProvider } from "@/modules/teachers";
import { CoordinatorsProvider } from "@/modules/coordinators";
import { PreviewPortal } from "@/modules/auth";
import { StudentsProvider } from "@/modules/students";
import { SemesterReportsStoreProvider } from "@/modules/student-reports";
import { SubjectTeachersProvider } from "@/modules/subject-teachers";

export default function DashboardLayout({ children }) {
  return <PreviewPortal><AccountProvider><MasterDataProvider><StudentFilesMasterReferences /><StudentsProvider><SemesterReportsStoreProvider><TeachersProvider><CoordinatorsProvider><SubjectsProvider><SubjectTeachersProvider><ReportSettingsProvider><GradeSubmissionsProvider><AccessProvider><DiplomasProvider><SklProvider><DashboardShell>{children}</DashboardShell></SklProvider></DiplomasProvider></AccessProvider></GradeSubmissionsProvider></ReportSettingsProvider></SubjectTeachersProvider></SubjectsProvider></CoordinatorsProvider></TeachersProvider></SemesterReportsStoreProvider></StudentsProvider></MasterDataProvider></AccountProvider></PreviewPortal>;
}
