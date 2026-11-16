import React, { useEffect, useState, useCallback } from 'react';
import { getTransactions } from '../../services/api';
import TransactionFilters from './TransactionFilters';
import TransactionTable from './TransactionTable';
import PaginationControls from './PaginationControls';
import './Transactions.css';

const DEFAULT_FILTERS = {
  area: '',
  propertyType: '',
  startDate: '',
  endDate: '',
};

export default function TransactionsView() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [activeFilters, setActiveFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [data, setData] = useState({
    items: [],
    total: 0,
    totalPages: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRecords = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getTransactions({
        page,
        pageSize,
        area: activeFilters.area,
        propertyType: activeFilters.propertyType,
        startDate: activeFilters.startDate,
        endDate: activeFilters.endDate,
      });

      setData({
        items: res.items || [],
        total: res.total || 0,
        totalPages: res.total_pages || 0,
      });
    } catch (err) {
      setError(err.message || 'Error communicating with backend API.');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, activeFilters]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = () => {
    setPage(1);
    setActiveFilters({ ...filters });
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setActiveFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  const handlePageSizeChange = (newSize) => {
    setPageSize(newSize);
    setPage(1);
  };

  return (
    <div className="transactions-view">
      <div className="view-header">
        <div>
          <h2>Real Estate Transactions Explorer</h2>
          <p className="view-subtitle">
            Search, filter, and inspect verified individual transaction records directly from the database.
          </p>
        </div>
      </div>

      {/* Filter Component */}
      <TransactionFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />

      {/* Main Content Area: 4 UI States */}
      <div className="table-card">
        {loading && (
          <div className="state-container state-loading">
            <div className="spinner" />
            <p>Querying Dubai Land Department transactions...</p>
          </div>
        )}

        {!loading && error && (
          <div className="state-container state-error">
            <div className="error-icon">⚠️</div>
            <h3>Unable to fetch transactions</h3>
            <p className="error-text">{error}</p>
            <button className="btn-retry" onClick={fetchRecords}>
              Retry Query
            </button>
          </div>
        )}

        {!loading && !error && data.items.length === 0 && (
          <div className="state-container state-empty">
            <div className="empty-icon">📂</div>
            <h3>No transactions found</h3>
            <p className="empty-text">
              No records match your selected filter criteria. Try broadening your dates or clearing your community search.
            </p>
            <button className="btn-filter-reset" onClick={handleResetFilters}>
              Clear All Filters
            </button>
          </div>
        )}

        {!loading && !error && data.items.length > 0 && (
          <>
            <TransactionTable items={data.items} />
            <PaginationControls
              page={page}
              pageSize={pageSize}
              total={data.total}
              totalPages={data.totalPages}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </>
        )}
      </div>
    </div>
  );
}
