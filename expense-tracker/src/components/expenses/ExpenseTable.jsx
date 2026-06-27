// src/components/expenses/ExpenseTable.jsx
import React, { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import CategoryBadge from '../common/CategoryBadge.jsx';
import ConfirmModal from '../common/ConfirmModal.jsx';
import ExpenseForm from './ExpenseForm.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function ExpenseTable({ expenses }) {
  const { deleteExpense } = useApp();
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [page, setPage] = useState(1);
  const PER_PAGE = 5;
  const totalPages = Math.ceil(expenses.length / PER_PAGE);
  const paginated = expenses.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Expense</th>
              <th>Category</th>
              <th>Payment Method</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
                  No expenses found.
                </td>
              </tr>
            ) : paginated.map((e, i) => (
              <tr key={e.id}>
                <td style={{ color: 'var(--text-muted)' }}>{(page - 1) * PER_PAGE + i + 1}</td>
                <td>{new Date(e.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                <td><span style={{ fontWeight: 600 }}>{e.expense}</span></td>
                <td><CategoryBadge category={e.category} /></td>
                <td>{e.paymentMethod || '—'}</td>
                <td style={{ fontWeight: 700, color: 'var(--danger)' }}>₹{e.amount.toLocaleString('en-IN')}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setEditItem(e)} title="Edit">
                      <Pencil size={14} />
                    </button>
                    <button
                      className="btn btn-sm btn-icon"
                      style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: 'none' }}
                      onClick={() => setDeleteId(e.id)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <span>Showing {Math.min((page - 1) * PER_PAGE + 1, expenses.length)}–{Math.min(page * PER_PAGE, expenses.length)} of {expenses.length} expenses</span>
          <div className="page-btns">
            <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i + 1} className={`page-btn ${page === i + 1 ? 'active' : ''}`} onClick={() => setPage(i + 1)}>
                {i + 1}
              </button>
            ))}
            <button className="page-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>›</button>
          </div>
        </div>
      )}

      {/* Modals */}
      <ExpenseForm isOpen={!!editItem} onClose={() => setEditItem(null)} editData={editItem} />
      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteExpense(deleteId)}
        message="You sure to delete this expense? This action cannot be undone."
      />
    </>
  );
}
