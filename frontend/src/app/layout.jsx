import "./globals.css";
import "@/styles/design-tokens.css";
import "@/styles/components/table-theme.css";
import "@/styles/components/portal-loading.css";
import "@/styles/fontawesome.css";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { TooltipProvider } from "@/components/ui/TooltipProvider";
import { FeedbackProvider } from "@/components/ui/FeedbackProvider";
import { PreviewSessionProvider } from "@/modules/auth";
import { StudentRecordsProvider } from "@/modules/students";
import { StudentFilesStoreProvider } from "@/modules/student-files";

export const metadata = {
  title: "Arsip Digital | SI-MATSAMA",
  description: "Pratinjau frontend aplikasi arsip digital.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body><TooltipProvider><ToastProvider><FeedbackProvider><StudentRecordsProvider><StudentFilesStoreProvider><PreviewSessionProvider>{children}</PreviewSessionProvider></StudentFilesStoreProvider></StudentRecordsProvider></FeedbackProvider></ToastProvider></TooltipProvider></body>
    </html>
  );
}
