import { DashboardShell } from "@/modules/shell";
import { AccountProvider } from "@/modules/account";

export default function DashboardLayout({ children }) {
  return <AccountProvider><DashboardShell>{children}</DashboardShell></AccountProvider>;
}
