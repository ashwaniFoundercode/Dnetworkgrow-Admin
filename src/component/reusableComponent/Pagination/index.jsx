// Reusable pagination bar with optional Rows per page select or Showing text
// Props: currentPage, totalPages, onPageChange, rowsPerPage, onRowsPerPageChange, rowsPerPageOptions, showingText
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  rowsPerPage,
  onRowsPerPageChange,
  rowsPerPageOptions = [5, 8, 10, 20],
  showingText = "",
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
      <div className="flex items-center gap-2 text-[13px] text-muted">
        {showingText ? (
          <span>{showingText}</span>
        ) : rowsPerPage !== undefined ? (
          <>
            <span>Rows per page</span>
            <select
              value={rowsPerPage}
              onChange={(e) =>
                onRowsPerPageChange && onRowsPerPageChange(Number(e.target.value))
              }
              className="h-8 rounded-md border border-line bg-surface px-2 text-[13px] font-medium text-heading outline-none cursor-pointer"
            >
              {rowsPerPageOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </>
        ) : null}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange && onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="h-8 w-8 rounded-md border border-line bg-surface flex items-center justify-center text-muted hover:text-heading disabled:opacity-40 cursor-pointer"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange && onPageChange(page)}
              className={`h-8 w-8 rounded-md text-[13px] font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                isActive
                  ? "bg-primary text-white"
                  : "border border-line bg-surface text-heading hover:bg-page"
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() =>
            onPageChange && onPageChange(Math.min(totalPages, currentPage + 1))
          }
          disabled={currentPage >= totalPages}
          className="h-8 w-8 rounded-md border border-line bg-surface flex items-center justify-center text-muted hover:text-heading disabled:opacity-40 cursor-pointer"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
