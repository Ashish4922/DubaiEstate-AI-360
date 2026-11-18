import React, { useEffect, useState } from 'react';
import { getMetadata } from '../../services/api';
import './Transactions.css';

export default function TransactionFilters({
  filters,
  onFilterChange,
  onApply,
  onReset,
  loading = false,
}) {
  const [metadata, setMetadata] = useState({ areas: [], property_types: [] });
  const [metadataLoading, setMetadataLoading] = useState(true);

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
      .catch((err) => {
        console.warn('Failed to load filter metadata:', err);
      })
      .finally(() => {
        if (isMounted) setMetadataLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleDropdownChange = (e) => {
    const { name, value } = e.target;
    // Notify parent with autoApply=true for dropdowns to immediately synchronize table and KPIs
    onFilterChange(name, value, true);
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    // Keep local change for dates; applied via form submission or Apply button
    onFilterChange(name, value, false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply();
  };

  return (
    <form className="filters-card" onSubmit={handleSubmit}>
      <div className="filters-header">
        <span className="filters-title">🔍 Market &amp; Community Filters</span>
        {(filters.area || filters.propertyType || filters.startDate || filters.endDate) && (
          <span className="filters-active-tag">Active Filters Applied</span>
        )}
      </div>

      <div className="filters-grid">
        {/* Area Filter Dropdown */}
        <div className="filter-group">
          <label htmlFor="filter-area">Community / Area</label>
          <select
            id="filter-area"
            name="area"
            value={filters.area || ''}
            onChange={handleDropdownChange}
            disabled={metadataLoading}
          >
            <option value="">
              {metadataLoading
                ? 'Loading areas...'
                : `All Communities (${metadata.areas.length})`}
            </option>
            {metadata.areas.map((areaName) => (
              <option key={areaName} value={areaName}>
                {areaName}
              </option>
            ))}
          </select>
        </div>

        {/* Property Type Filter Dropdown */}
        <div className="filter-group">
          <label htmlFor="filter-prop-type">Property Type</label>
          <select
            id="filter-prop-type"
            name="propertyType"
            value={filters.propertyType || ''}
            onChange={handleDropdownChange}
            disabled={metadataLoading}
          >
            <option value="">All Classifications</option>
            {metadata.property_types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
            {/* Common property subtypes from dataset for convenience */}
            <option value="Flat">Flat</option>
            <option value="Villa">Villa</option>
            <option value="Office">Office</option>
            <option value="Commercial">Commercial</option>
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
            onChange={handleDateChange}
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
            onChange={handleDateChange}
          />
        </div>
      </div>

      <div className="filters-actions">
        <button
          type="button"
          className="btn-filter-reset"
          onClick={onReset}
          disabled={loading}
        >
          Reset Filters
        </button>
        <button
          type="submit"
          className="btn-filter-apply"
          disabled={loading}
        >
          {loading ? 'Applying...' : 'Apply Filters'}
        </button>
      </div>
    </form>
  );
}
