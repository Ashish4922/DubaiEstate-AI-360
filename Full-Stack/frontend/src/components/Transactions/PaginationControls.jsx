import React from 'react';
import './Transactions.css';

export default function PaginationControls({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
  onPageSizeChange,
}) {
  const startRecord = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endRecord = Math.min(page * pageSize, total);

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
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>

        <div className="page-buttons">
          <button
            className="btn-page"
            disabled={page <= 1}
            onClick={() => onPageChange(1)}
            title="First Page"
          >
            « First
          </button>
          <button
            className="btn-page"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            title="Previous Page"
          >
            ‹ Prev
          </button>

          <span className="page-indicator">
            Page <strong>{page}</strong> of <strong>{Math.max(totalPages, 1)}</strong>
          </span>

          <button
            className="btn-page"
            disabled={page >= totalPages || totalPages === 0}
            onClick={() => onPageChange(page + 1)}
            title="Next Page"
          >
            Next ›
          </button>
          <button
            className="btn-page"
            disabled={page >= totalPages || totalPages === 0}
            onClick={() => onPageChange(totalPages)}
            title="Last Page"
          >
            Last »
          </button>
        </div>
      </div>
    </div>
  );
}
