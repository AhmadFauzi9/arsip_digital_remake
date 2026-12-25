import Image from "next/image";
import FormDialog from "@/components/ui/FormDialog";

export default function FileTutorial({ state }) {
  const { kind, index, zoom } = state.tutorial;
  const src = `/tutorial/compress-${kind}/step_${index + 1}_${kind === "pdf" ? "pdf" : "image"}.png`;
  const url = kind === "pdf" ? "https://bigpdf.11zon.com/en/compress-pdf/" : "https://imagecompressor.11zon.com/en/image-compressor/";
  return <FormDialog title={zoom ? "Preview Panduan" : kind === "pdf" ? "Cara Kompres File PDF" : "Cara Kompres Gambar JPG/PNG"} onClose={() => zoom ? state.zoomTutorial(false) : state.closeTutorial()} overlayClassName="student-file-tutorial-overlay" className={`student-file-tutorial${zoom ? " is-zoom" : ""}`} footer={<a href={url} target="_blank" rel="noopener noreferrer" className="data-primary" onClick={state.closeTutorial}>Buka Website Kompresi →</a>}>
    <button type="button" className="student-file-tutorial-image" aria-label={zoom ? "Tutup preview gambar" : "Perbesar gambar panduan"} onClick={() => state.zoomTutorial(!zoom)}><Image src={src} alt={`Langkah ${index + 1}`} width={1200} height={850} unoptimized style={{ width: zoom ? 1200 : "100%", maxWidth: zoom ? "none" : "100%", height: "auto" }} /></button>
    {!zoom && <><nav className="student-file-tutorial-nav" aria-label="Langkah kompres"><button type="button" aria-label="Sebelumnya" onClick={() => state.tutorialStep((index + 1) % 2)}>‹</button>{[0, 1].map(step => <button type="button" className="student-file-tutorial-dot" key={step} aria-label={`Slide ${step + 1}`} aria-current={index === step ? "step" : undefined} onClick={() => state.tutorialStep(step)} />)}<button type="button" aria-label="Berikutnya" onClick={() => state.tutorialStep((index + 1) % 2)}>›</button></nav><p className="data-note">Silakan ikuti panduan di atas. Klik tombol di bawah untuk membuka website kompresi.</p></>}
  </FormDialog>;
}
