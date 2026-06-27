// src/components/layout/Layout.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Topbar pathname={location.pathname} />
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
