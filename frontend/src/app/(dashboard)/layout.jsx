import { DashboardShell } from "@/modules/shell";
import { AccessProvider } from "@/modules/access";
import { AccountProvider } from "@/modules/account";
import { MasterDataProvider } from "@/modules/master";
import { TeachersProvider } from "@/modules/teachers";
import { CoordinatorsProvider } from "@/modules/coordinators";
import { PreviewPortal } from "@/modules/auth";
import { StudentsProvider } from "@/modules/students";

export default function DashboardLayout({ children }) {
  return <PreviewPortal><AccountProvider><MasterDataProvider><StudentsProvider><TeachersProvider><CoordinatorsProvider><AccessProvider><DashboardShell>{children}</DashboardShell></AccessProvider></CoordinatorsProvider></TeachersProvider></StudentsProvider></MasterDataProvider></AccountProvider></PreviewPortal>;
}
