import Image from "next/image";
import "@/styles/components/portal-loading.css";

export default function PortalLoading({
  title = "Menyiapkan portal pratinjau…",
  subtitle = "Mohon tunggu sebentar, sesi dan data sedang dimuat.",
}) {
  return (
    <div className="ui-portal-loading" role="status" aria-live="polite">
      <div className="ui-portal-loading-card">
        <Image
          src="/logos/SI-MATSAMA_logo_hijau.svg"
          alt="SI-MATSAMA"
          width={160}
          height={37}
          className="ui-portal-loading-brand"
          priority
        />
        <div className="ui-portal-loading-spinner" aria-hidden="true" />
        <div className="ui-portal-loading-text">
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
      </div>
    </div>
  );
}
