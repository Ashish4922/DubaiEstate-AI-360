import React from 'react';
import StatusBadge from '../common/StatusBadge';

export default function Header({ activeTab, onTabChange, backendHealthy }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <div
          className="header-brand"
          onClick={() => onTabChange && onTabChange('dashboard')}
          role="button"
          tabIndex={0}
        >
          <div className="brand-icon">DE</div>
          <div>
            <h1 className="brand-title">DubaiEstate AI 360</h1>
            <span className="brand-subtitle">Real Estate Intelligence Platform</span>
          </div>
        </div>

        {onTabChange && (
          <nav className="header-nav">
            <button
              type="button"
              className={`nav-tab ${activeTab === 'dashboard' ? 'nav-tab-active' : ''}`}
              onClick={() => onTabChange('dashboard')}
            >
              📊 Executive Dashboard
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === 'transactions' ? 'nav-tab-active' : ''}`}
              onClick={() => onTabChange('transactions')}
            >
              📋 Transaction Explorer
            </button>
          </nav>
        )}
      </div>

      <div className="header-meta">
        <StatusBadge
          type={backendHealthy ? 'success' : 'warning'}
          label={backendHealthy ? 'Backend Connected' : 'Connecting to API...'}
        />
        <StatusBadge type="info" label="Week 1 Complete" />
      </div>
    </header>
  );
}
