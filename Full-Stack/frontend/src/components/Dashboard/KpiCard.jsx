import React from 'react';
import './Dashboard.css';

export default function KpiCard({ title, value, unit, subtitle, badgeText, badgeType = 'info' }) {
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <span className="kpi-title">{title}</span>
        {badgeText && <span className={`kpi-badge kpi-badge-${badgeType}`}>{badgeText}</span>}
      </div>
      <div className="kpi-body">
        <span className="kpi-value">{value}</span>
        {unit && <span className="kpi-unit">{unit}</span>}
      </div>
      {subtitle && <p className="kpi-subtitle">{subtitle}</p>}
    </div>
  );
}
