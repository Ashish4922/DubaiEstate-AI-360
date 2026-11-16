import React, { useState, useEffect } from 'react';
import MainLayout from './components/layout/MainLayout';
import DashboardView from './components/Dashboard/DashboardView';
import TransactionsView from './components/Transactions/TransactionsView';
import { getHealth } from './services/api';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [backendHealthy, setBackendHealthy] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const verifyHealth = async () => {
      try {
        const res = await getHealth();
        if (isMounted && (res.status === 'healthy' || res.status === 'ok')) {
          setBackendHealthy(true);
        }
      } catch {
        if (isMounted) setBackendHealthy(false);
      }
    };

    verifyHealth();
    const interval = setInterval(verifyHealth, 15000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <MainLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      backendHealthy={backendHealthy}
    >
      <div className="app-container">
        {activeTab === 'dashboard' ? (
          <DashboardView onNavigateToTransactions={() => setActiveTab('transactions')} />
        ) : (
          <TransactionsView />
        )}
      </div>
    </MainLayout>
  );
}
