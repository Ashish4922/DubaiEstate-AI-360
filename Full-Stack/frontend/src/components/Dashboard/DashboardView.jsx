import React, { useEffect, useState } from 'react';
import { getSummary } from '../../services/api';
import KpiCard from './KpiCard';
import MonthlyChart from './MonthlyChart';
import PropertyTypeChart from './PropertyTypeChart';
import TopAreasTable from './TopAreasTable';
import './Dashboard.css';

export default function DashboardView({ onNavigateToTransactions }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getSummary();
      setSummary(res);
    } catch (err) {
      setError(err.message || 'Failed to connect to backend service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatCurrencyAED = (amount) => {
    if (!amount && amount !== 0) return 'AED 0.00';
    if (amount >= 1e9) {
      return `AED ${(amount / 1e9).toFixed(2)}B`;
    }
    if (amount >= 1e6) {
      return `AED ${(amount / 1e6).toFixed(2)}M`;
    }
    return `AED ${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner" />
        <p>Loading real estate executive KPIs and aggregate analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <div className="error-icon">⚠️</div>
        <h3>Unable to load dashboard intelligence</h3>
        <p className="error-message">{error}</p>
        <button className="btn-retry" onClick={loadData}>
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-view">
      {/* Platform Title Banner */}
      <div className="dashboard-banner">
        <div>
          <h2>Dubai Real Estate Market Intelligence</h2>
          <p className="banner-desc">
            Aggregated metrics derived from 134,000+ official Dubai Land Department transactions (2026).
          </p>
        </div>
        {onNavigateToTransactions && (
          <button className="btn-primary" onClick={onNavigateToTransactions}>
            Explore Transactions Table →
          </button>
        )}
      </div>

      {/* Mandatory Day 6 KPI Cards Grid */}
      <div className="kpi-grid">
        <KpiCard
          title="Total Transactions"
          value={summary?.total_transactions?.toLocaleString() || '0'}
          subtitle="Total verified transaction records"
          badgeText="Official Ingestion"
          badgeType="success"
        />
        <KpiCard
          title="Total Transaction Value"
          value={formatCurrencyAED(summary?.total_value_aed)}
          subtitle="Cumulative monetary volume"
          badgeText="AED Currency"
          badgeType="info"
        />
        <KpiCard
          title="Median Transaction Value"
          value={formatCurrencyAED(summary?.median_value_aed)}
          subtitle="Robust midpoint benchmark"
          badgeText="Median Value"
          badgeType="info"
        />
        <KpiCard
          title="Distinct Areas / Communities"
          value={summary?.distinct_areas?.toLocaleString() || '0'}
          subtitle="Active Dubai sub-markets"
          badgeText="Geographic Coverage"
          badgeType="success"
        />
      </div>

      {/* Visual Aggregation Distribution Charts */}
      <div className="charts-grid">
        <MonthlyChart data={summary?.monthly_activity} />
        <PropertyTypeChart data={summary?.property_type_breakdown} />
      </div>

      {/* Leaderboard Table */}
      <div className="leaderboard-section">
        <TopAreasTable data={summary?.top_areas} />
      </div>
    </div>
  );
}
