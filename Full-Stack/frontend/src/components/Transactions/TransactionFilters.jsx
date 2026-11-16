import React, { useEffect, useState } from 'react';
import { getMetadata } from '../../services/api';
import './Transactions.css';

export default function TransactionFilters({ filters, onFilterChange, onApply, onReset }) {
  const [metadata, setMetadata] = useState({ areas: [], property_types: [] });

  useEffect(() => {
    let isMounted = true;
    getMetadata()
      .then((data) => {
        if (isMounted && data) {
          setMetadata({
            areas: data.areas || [],
            property_types: data.property_types || [],
          });
        }
      })
      .catch(() => {
        // Fallback silently if metadata endpoint not ready
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply();
  };

  return (
    <form className="filters-card" onSubmit={handleSubmit}>
      <div className="filters-grid">
        {/* Area Filter */}
        <div className="filter-group">
          <label htmlFor="filter-area">Community / Area</label>
          <input
            id="filter-area"
            type="text"
            name="area"
            list="areas-datalist"
            placeholder="e.g. Dubai Marina, Business Bay"
            value={filters.area || ''}
            onChange={handleChange}
          />
          <datalist id="areas-datalist">
            {metadata.areas.slice(0, 50).map((a) => (
              <option key={a} value={a} />
            ))}
          </datalist>
        </div>

        {/* Property Type Filter */}
        <div className="filter-group">
          <label htmlFor="filter-prop-type">Property Type</label>
          <select
            id="filter-prop-type"
            name="propertyType"
            value={filters.propertyType || ''}
            onChange={handleChange}
          >
            <option value="">All Classifications</option>
            {metadata.property_types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
            <option value="Flat">Flat</option>
            <option value="Villa">Villa</option>
            <option value="Office">Office</option>
          </select>
        </div>

        {/* Start Date Filter */}
        <div className="filter-group">
          <label htmlFor="filter-start-date">Start Date</label>
          <input
            id="filter-start-date"
            type="date"
            name="startDate"
            value={filters.startDate || ''}
            onChange={handleChange}
          />
        </div>

        {/* End Date Filter */}
        <div className="filter-group">
          <label htmlFor="filter-end-date">End Date</label>
          <input
            id="filter-end-date"
            type="date"
            name="endDate"
            value={filters.endDate || ''}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="filters-actions">
        <button type="submit" className="btn-filter-apply">
          🔍 Apply Filters
        </button>
        <button type="button" className="btn-filter-reset" onClick={onReset}>
          Reset
        </button>
      </div>
    </form>
  );
}
