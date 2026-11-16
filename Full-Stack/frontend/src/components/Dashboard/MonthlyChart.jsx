import React from 'react';
import './Dashboard.css';

export default function MonthlyChart({ data = [] }) {
  if (!data || data.length === 0) {
    return <div className="chart-empty">No monthly activity data available.</div>;
  }

  const maxCount = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h4>Monthly Transaction Volume (2026)</h4>
        <span className="chart-badge">Actual Ingested Data</span>
      </div>
      <div className="monthly-bars">
        {data.map((item) => {
          const heightPct = Math.round((item.count / maxCount) * 100);
          return (
            <div key={item.month} className="bar-column" title={`${item.month}: ${item.count.toLocaleString()} tx (AED ${(item.total_value_aed / 1e9).toFixed(2)}B)`}>
              <div className="bar-value">{item.count > 1000 ? `${(item.count / 1000).toFixed(1)}k` : item.count}</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ height: `${Math.max(heightPct, 6)}%` }}
                />
              </div>
              <div className="bar-label">{item.month}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
