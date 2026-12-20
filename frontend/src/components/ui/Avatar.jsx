import Image from "next/image";

export default function Avatar({ name, size = 31, className = "", src, alt = "Foto profil" }) {
  const initials = String(name || "Admin").trim().split(/\s+/).slice(0, 2)
    .map(part => part[0]).join("").toUpperCase();
  if (src) return <Image src={src} alt={alt} width={size} height={size} unoptimized
    className={`preview-avatar ${className}`} style={{ width: size, height: size, objectFit: "cover" }} />;
  return <span className={`preview-avatar ${className}`} style={{ width: size, height: size }} aria-hidden="true">{initials}</span>;
}
