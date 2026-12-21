import PageSizeSelect from "./PageSizeSelect";

export default function Pagination({ page, pages, total, start, end, onChange, label = "Halaman data", pageSize, pageSizes, onPageSizeChange, includeAll = false }) {
  const first = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from({ length: Math.min(5, pages) }, (_, index) => first + index);
  return <footer className="data-pagination">
    <div className="data-pagination-summary">
      {pageSizes && <PageSizeSelect value={pageSize} sizes={pageSizes} onChange={onPageSizeChange} includeAll={includeAll} label={`${label}: baris per halaman bawah`} />}
      <span role="status">Menampilkan {total ? start + 1 : 0}–{Math.min(end, total)} dari {total} data</span>
    </div>
    <nav aria-label={label}>
      <button type="button" aria-label="Halaman sebelumnya" disabled={page <= 1} onClick={() => onChange(page - 1)}>‹</button>
      {numbers.map(number => <button key={number} type="button" aria-label={`Halaman ${number}`} aria-current={page === number ? "page" : undefined} onClick={() => onChange(number)}>{number}</button>)}
      <button type="button" aria-label="Halaman berikutnya" disabled={page >= pages} onClick={() => onChange(page + 1)}>›</button>
    </nav>
  </footer>;
}
