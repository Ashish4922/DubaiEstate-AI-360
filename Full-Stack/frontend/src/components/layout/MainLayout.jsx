import React from 'react';
import Header from './Header';
import Footer from './Footer';
import './Layout.css';

export default function MainLayout({ children, activeTab, onTabChange, backendHealthy }) {
  return (
    <div className="app-layout">
      <Header
        activeTab={activeTab}
        onTabChange={onTabChange}
        backendHealthy={backendHealthy}
      />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}
