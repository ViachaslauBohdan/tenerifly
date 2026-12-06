interface CatalogPaginationControlsProps {
  currentPage: number;
  totalPages: number;
  previousLabel: string;
  nextLabel: string;
  onPageChange: (page: number) => void;
  onPreviousPage: () => void;
  onNextPage: () => void;
}

const navButtonClass =
  "flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors";

/** Up to five page numbers centred on the current page. */
function visiblePageNumbers(currentPage: number, totalPages: number): number[] {
  return Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    if (totalPages <= 5 || currentPage <= 3) return i + 1;
    if (currentPage >= totalPages - 2) return totalPages - 4 + i;
    return currentPage - 2 + i;
  });
}

export function CatalogPaginationControls({
  currentPage,
  totalPages,
  previousLabel,
  nextLabel,
  onPageChange,
  onPreviousPage,
  onNextPage,
}: CatalogPaginationControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onPreviousPage}
        disabled={currentPage === 1}
        className={navButtonClass}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="sr-only sm:not-sr-only">{previousLabel}</span>
      </button>

      <div className="flex items-center gap-1">
        {visiblePageNumbers(currentPage, totalPages).map((pageNumber) => (
          <button
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              currentPage === pageNumber
                ? "bg-blue-600 text-white"
                : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-50 hover:text-gray-700"
            }`}
          >
            {pageNumber}
          </button>
        ))}

        {totalPages > 5 && currentPage < totalPages - 2 && (
          <span className="px-2 text-gray-500">...</span>
        )}
      </div>

      <button
        onClick={onNextPage}
        disabled={currentPage === totalPages}
        className={navButtonClass}
      >
        <span className="sr-only sm:not-sr-only">{nextLabel}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
