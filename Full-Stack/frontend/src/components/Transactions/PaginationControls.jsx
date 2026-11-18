import React from 'react';
import './Transactions.css';

export default function PaginationControls({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
  onPageSizeChange,
  disabled = false,
}) {
  const startRecord = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endRecord = Math.min(page * pageSize, total);
  const safeTotalPages = Math.max(totalPages, 1);
  const isFirstPage = page <= 1 || total === 0;
  const isLastPage = page >= totalPages || total === 0;

  return (
    <div className="pagination-bar">
      <div className="pagination-info">
        Showing <strong>{startRecord.toLocaleString()}</strong> to{' '}
        <strong>{endRecord.toLocaleString()}</strong> of{' '}
        <strong>{total.toLocaleString()}</strong> transactions
      </div>

      <div className="pagination-controls">
        <div className="page-size-selector">
          <label htmlFor="page-size-select">Per page:</label>
          <select
            id="page-size-select"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            disabled={disabled}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>

        <div className="page-buttons">
          <button
            type="button"
            className="btn-page"
            disabled={disabled || isFirstPage}
            onClick={() => onPageChange(1)}
            title="First Page"
            aria-label="First Page"
          >
            « First
          </button>
          <button
            type="button"
            className="btn-page"
            disabled={disabled || isFirstPage}
            onClick={() => onPageChange(page - 1)}
            title="Previous Page"
            aria-label="Previous Page"
          >
            ‹ Prev
          </button>

          <span className="page-indicator">
            Page <strong>{total === 0 ? 0 : page}</strong> of{' '}
            <strong>{safeTotalPages}</strong>
          </span>

          <button
            type="button"
            className="btn-page"
            disabled={disabled || isLastPage}
            onClick={() => onPageChange(page + 1)}
            title="Next Page"
            aria-label="Next Page"
          >
            Next ›
          </button>
          <button
            type="button"
            className="btn-page"
            disabled={disabled || isLastPage}
            onClick={() => onPageChange(totalPages)}
            title="Last Page"
            aria-label="Last Page"
          >
            Last »
          </button>
        </div>
      </div>
    </div>
  );
}
