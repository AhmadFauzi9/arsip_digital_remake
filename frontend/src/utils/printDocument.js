// Acuan: SI-MATSAMA styles/print.css. CSS hanya dimuat dalam iframe cetak.
const PRINT_STYLES = `
@font-face { font-family: "Rubik"; src: url("/vendor/rubik/rubik-latin.woff2") format("woff2"); font-style: normal; font-weight: 300 900; font-display: swap; }
@page { size: auto; margin: 5mm; }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; padding: 20px; background: white; color: black; font: 12px/normal "Rubik", system-ui, sans-serif; }
.print-header { text-align: center; border-bottom: 2px solid black; margin-bottom: 10px; padding-bottom: 5px; }
.print-header h1 { font-size: 16px; margin: 5px 0; font-weight: bold; text-transform: uppercase; }
.print-header p { font-size: 12px; margin: 2px 0; }
.print-info { width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 10px; }
.print-info td { border: 0; text-align: left; padding: 0; }
.print-info .info-label { width: 80px; }
.print-info .info-colon { width: 10px; }
.print-info .info-date { text-align: right; }
.print-table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px; color: black; }
.print-table th, .print-table td { border: 1px solid black; padding: 4px; text-align: center; vertical-align: middle; }
.print-table th { background: #f0f0f0; }
thead { display: table-header-group; }
tr { break-inside: avoid; }
.print-table .print-name { text-align: left; padding-left: 5px; }
.print-table .print-nowrap { white-space: nowrap; }
.signature-section { margin-top: 30px; font-size: 12px; break-inside: avoid; }
.signature-flex { display: flex; justify-content: space-between; text-align: center; }
.signature-box { width: 40%; }
.signature-space { height: 60px; }
.signature-name { font-weight: bold; text-decoration: underline; }
.keterangan-badge { color: white; border-radius: 50px; padding: 2px 8px; font-size: 10px; font-weight: bold; display: inline-block; text-align: center; vertical-align: middle; }
.status-complete { background: #149f1d; }
.status-missing { background: #dc3545; }
.status-blur, .status-neutral { background: #6c757d; }
.file-present { color: #149f1d; font-weight: bold; }
.file-blurred { color: #6c757d; font-weight: bold; }
.print-group { break-before: page; }
.print-group:first-child { break-before: auto; }
`;

export const PRINT_SCHOOL_NAME = "MTS AL AMIRIYYAH BLOKAGUNG";

export function appendPrintText(parent, tag, value, className) {
  const node = parent.ownerDocument.createElement(tag);
  node.textContent = String(value ?? "");
  if (className) node.className = className;
  parent.appendChild(node);
  return node;
}

export function createPrintDocument(title, { portrait = false } = {}) {
  const copy = document.implementation.createHTMLDocument(title);
  copy.documentElement.lang = "id";
  const meta = copy.createElement("meta"); meta.setAttribute("charset", "utf-8"); copy.head.appendChild(meta);
  appendPrintText(copy.head, "style", PRINT_STYLES + (portrait ? "\n@page { size: A4 portrait; }" : ""));
  return copy;
}

export function appendPrintHeader(parent, title, subtitle) {
  const header = appendPrintText(parent, "header", "", "print-header");
  appendPrintText(header, "h1", title);
  appendPrintText(header, "p", PRINT_SCHOOL_NAME);
  if (subtitle) appendPrintText(header, "p", subtitle);
}

export function printDocument(copy) {
  return new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.title = `Cetak ${copy.title}`; frame.setAttribute("aria-hidden", "true"); frame.tabIndex = -1;
    frame.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0;";
    let cleanupTimer;
    const cleanup = () => { clearTimeout(cleanupTimer); frame.remove(); };
    frame.onload = async () => {
      try {
        await frame.contentDocument.fonts.ready;
        frame.contentWindow.addEventListener("afterprint", cleanup, { once: true });
        cleanupTimer = setTimeout(cleanup, 60000);
        frame.contentWindow.focus(); frame.contentWindow.print(); resolve();
      } catch (error) { cleanup(); reject(error); }
    };
    frame.srcdoc = "<!doctype html>" + copy.documentElement.outerHTML;
    document.body.appendChild(frame);
  });
}
