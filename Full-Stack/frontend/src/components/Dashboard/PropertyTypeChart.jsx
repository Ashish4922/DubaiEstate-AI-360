import React from 'react';
import './Dashboard.css';

export default function PropertyTypeChart({ data = [] }) {
  if (!data || data.length === 0) {
    return <div className="chart-empty">No property type data available.</div>;
  }

  const colorMap = {
    Unit: '#3b82f6',
    Building: '#10b981',
    Land: '#f59e0b',
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h4>Property Classification Distribution</h4>
        <span className="chart-badge">Volume Breakdown</span>
      </div>
      <div className="distribution-list">
        {data.map((item) => {
          const barColor = colorMap[item.property_type] || '#6366f1';
          return (
            <div key={item.property_type} className="distribution-item">
              <div className="dist-row">
                <span className="dist-label">
                  <span className="color-dot" style={{ backgroundColor: barColor }} />
                  {item.property_type}
                </span>
                <span className="dist-numbers">
                  <strong>{item.count.toLocaleString()}</strong> ({item.percentage}%)
                </span>
              </div>
              <div className="dist-track">
                <div
                  className="dist-fill"
                  style={{ width: `${item.percentage}%`, backgroundColor: barColor }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
