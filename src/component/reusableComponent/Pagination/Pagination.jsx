import { ChevronLeft, ChevronRight } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  totalEntries = 0,
  pageSize = 10,
  onPageChange,
  className = "",
}) {
  const pageCount = Math.max(1, totalPages);
  const page = Math.min(Math.max(1, currentPage), pageCount);
  const startEntry = totalEntries > 0 ? (page - 1) * pageSize + 1 : 0;
  const endEntry = Math.min(page * pageSize, totalEntries);

  const getPageNumbers = () => {
    if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);
    if (page <= 3) return [1, 2, 3, 4, 5, "...", pageCount];
    if (page >= pageCount - 2) {
      return [1, "...", pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
    }
    return [1, "...", page - 1, page, page + 1, "...", pageCount];
  };

  const pages = getPageNumbers();
  const changePage = (nextPage) => {
    if (onPageChange && nextPage !== page) onPageChange(nextPage);
  };
  const buttonClass =
    "inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-lg border border-border-soft bg-white px-2.5 text-xs font-medium text-secondary transition-colors hover:border-primary/40 hover:bg-primary-light hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-40 sm:px-3";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-t border-border-soft bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5",
        className
      )}
    >
      <p className="text-center text-xs text-text-muted sm:text-left">
        Showing{" "}
        <span className="font-semibold text-secondary">{startEntry}</span> to{" "}
        <span className="font-semibold text-secondary">{endEntry}</span> of{" "}
        <span className="font-semibold text-secondary">{totalEntries}</span> entries
      </p>

      <nav className="flex items-center justify-center gap-1.5 sm:justify-end" aria-label="Pagination">
        <button
          type="button"
          onClick={() => changePage(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
          className={`${buttonClass} cursor-pointer`}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden md:inline">Previous</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {pages.map((pageNumber, index) =>
            pageNumber === "..." ? (
              <span
                key={`ellipsis-${index}`}
                className="px-1.5 text-sm text-text-muted"
                aria-hidden="true"
              >
                ...
              </span>
            ) : (
              <button
                key={pageNumber}
                type="button"
                onClick={() => changePage(pageNumber)}
                aria-label={`Go to page ${pageNumber}`}
                aria-current={page === pageNumber ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 cursor-pointer",
                  page === pageNumber
                    ? "border-primary bg-primary text-white shadow-xs"
                    : "border-border-soft bg-white text-secondary hover:border-primary/40 hover:bg-primary-light hover:text-primary"
                )}
              >
                {pageNumber}
              </button>
            )
          )}
        </div>

        <span className="min-w-20 text-center text-xs font-semibold text-secondary md:hidden" aria-live="polite">
          Page {page} of {pageCount}
        </span>

        <button
          type="button"
          onClick={() => changePage(page + 1)}
          disabled={page === pageCount}
          aria-label="Next page"
          className={`${buttonClass} cursor-pointer`}
        >
          <span className="hidden md:inline ">Next</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
