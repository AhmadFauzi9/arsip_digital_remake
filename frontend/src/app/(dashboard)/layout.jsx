import { DashboardShell } from "@/modules/shell";
import { AccessProvider } from "@/modules/access";
import { AccountProvider } from "@/modules/account";
import { MasterDataProvider } from "@/modules/master";
import { TeachersProvider } from "@/modules/teachers";
import { CoordinatorsProvider } from "@/modules/coordinators";

export default function DashboardLayout({ children }) {
  return <AccountProvider><MasterDataProvider><TeachersProvider><CoordinatorsProvider><AccessProvider><DashboardShell>{children}</DashboardShell></AccessProvider></CoordinatorsProvider></TeachersProvider></MasterDataProvider></AccountProvider>;
}
