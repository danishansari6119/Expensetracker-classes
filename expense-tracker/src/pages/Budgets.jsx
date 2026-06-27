// src/pages/Budgets.jsx
import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import BudgetForm from '../components/budgets/BudgetForm.jsx';
import ConfirmModal from '../components/common/ConfirmModal.jsx';

export default function Budgets() {
  const { budgets, deleteBudget, expenses } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Calculate spent per category
  const getSpent = (category) => expenses
    .filter(e => e.category === category)
    .reduce((s, e) => s + e.amount, 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>Budget Overview</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Track spending against your set budgets</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> New Budget
        </button>
      </div>

      {budgets.length === 0 ? (
        <div className="card empty-state">
          <h3>No Budgets Yet</h3>
          <p>Create your first budget to start tracking spending</p>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setShowAdd(true)}>
            <Plus size={16} /> Add Budget
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {budgets.map(b => {
            const spent = getSpent(b.category);
            const pct = Math.min(Math.round((spent / b.amount) * 100), 100);
            const isOver = spent > b.amount;
            const barColor = isOver ? 'var(--danger)' : pct > 75 ? 'var(--warning)' : 'var(--success)';

            return (
              <div key={b.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{b.category}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{b.month} {b.year}</div>
                  </div>
                  <button
                    className="btn btn-sm btn-icon"
                    style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: 'none' }}
                    onClick={() => setDeleteId(b.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Spent</span>
                  <span style={{ fontWeight: 700, color: isOver ? 'var(--danger)' : 'var(--text-dark)' }}>
                    ₹{spent.toLocaleString('en-IN')} / ₹{b.amount.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="budget-bar">
                  <div className="budget-bar-fill" style={{ width: `${pct}%`, background: barColor }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12 }}>
                  <span style={{ color: barColor, fontWeight: 600 }}>
                    {isOver ? `Over by ₹${(spent - b.amount).toLocaleString('en-IN')}` : `${pct}% used`}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    Remaining: ₹{Math.max(b.amount - spent, 0).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <BudgetForm isOpen={showAdd} onClose={() => setShowAdd(false)} />
      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteBudget(deleteId)}
        message="Delete this budget? This action cannot be undone."
      />
    </div>
  );
}
