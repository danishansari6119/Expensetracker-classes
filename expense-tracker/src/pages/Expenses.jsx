// src/pages/Expenses.jsx
import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import ExpenseTable from '../components/expenses/ExpenseTable.jsx';
import ExpenseForm from '../components/expenses/ExpenseForm.jsx';

export default function Expenses() {
  const { expenses, totalExpense } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const allCategories = ['All', ...new Set(expenses.map(e => e.category))];
  const filtered = expenses.filter(e => {
    const matchSearch = e.expense.toLowerCase().includes(search.toLowerCase()) ||
      e.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || e.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div>
      {/* Summary Strip */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <div className="card" style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Total Expenses</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--danger)' }}>₹{totalExpense.toLocaleString('en-IN')}</div>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Total Records</div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>{expenses.length}</div>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Avg. Per Expense</div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>
            ₹{expenses.length ? Math.round(totalExpense / expenses.length).toLocaleString('en-IN') : 0}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">All Expenses</span>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
            <Plus size={16} /> Add Expense
          </button>
        </div>

        <div className="search-bar">
          <Search size={15} color="var(--text-muted)" />
          <input
            placeholder="Search expense, category..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          {allCategories.map(c => (
            <button
              key={c}
              className={`filter-tab ${activeCategory === c ? 'active' : ''}`}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <ExpenseTable expenses={filtered} />
      </div>

      <ExpenseForm isOpen={showAdd} onClose={() => setShowAdd(false)} />
    </div>
  );
}
