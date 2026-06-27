// src/components/layout/Topbar.jsx
import React from 'react';
import { Calendar, Bell } from 'lucide-react';

const PAGE_TITLES = {
  '/': { title: 'Dashboard', sub: '' },
  '/expenses': { title: 'Expenses', sub: 'Track and manage your expenses' },
  '/budgets': { title: 'Budgets', sub: 'Set and monitor your budget limits' },
  '/categories': { title: 'Categories', sub: 'Manage expense categories' },
  '/reports': { title: 'Reports', sub: 'View financial insights and trends' },
  '/settings': { title: 'Settings', sub: 'Manage your account preferences' },
};

export default function Topbar({ pathname }) {
  const page = PAGE_TITLES[pathname] || PAGE_TITLES['/'];
  const today = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1>{page.title}</h1>
        <p>{page.sub}</p>
      </div>
      <div className="topbar-right">
        <div className="topbar-date">
          <Calendar size={14} />
          {today}
        </div>
        <button className="btn btn-ghost btn-icon" style={{ position: 'relative' }}>
          <Bell size={18} />
        </button>
      </div>
    </header>
  );
}
