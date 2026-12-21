import "./globals.css";
import "@/styles/design-tokens.css";
import "@/styles/components/table-theme.css";
import "@/styles/fontawesome.css";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { TooltipProvider } from "@/components/ui/TooltipProvider";
import { FeedbackProvider } from "@/components/ui/FeedbackProvider";

export const metadata = {
  title: "Arsip Digital | SI-MATSAMA",
  description: "Pratinjau frontend aplikasi arsip digital.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body><TooltipProvider><ToastProvider><FeedbackProvider>{children}</FeedbackProvider></ToastProvider></TooltipProvider></body>
    </html>
  );
}
