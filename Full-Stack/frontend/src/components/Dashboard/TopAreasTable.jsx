import React from 'react';
import './Dashboard.css';

export default function TopAreasTable({ data = [] }) {
  if (!data || data.length === 0) {
    return <div className="chart-empty">No community ranking data available.</div>;
  }

  const formatAED = (num) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    return num.toLocaleString();
  };

  return (
    <div className="top-areas-container">
      <div className="chart-header">
        <h4>Top 10 High-Volume Communities</h4>
        <span className="chart-badge">Volume &amp; Value Leaderboard</span>
      </div>
      <div className="table-wrapper">
        <table className="mini-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Community / Area</th>
              <th>Transactions</th>
              <th>Total Value (AED)</th>
              <th>Median Value (AED)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr key={item.area}>
                <td>
                  <span className={`rank-pill rank-${idx + 1}`}>#{idx + 1}</span>
                </td>
                <td className="area-name">{item.area}</td>
                <td>{item.count.toLocaleString()}</td>
                <td>AED {formatAED(item.total_value_aed)}</td>
                <td>AED {formatAED(item.median_value_aed)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
