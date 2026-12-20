import "./globals.css";
import "@/styles/design-tokens.css";
import "@/styles/fontawesome.css";
import { ToastProvider } from "@/components/ui/ToastProvider";

export const metadata = {
  title: "Arsip Digital | SI-MATSAMA",
  description: "Pratinjau frontend aplikasi arsip digital.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body><ToastProvider>{children}</ToastProvider></body>
    </html>
  );
}
