// src/components/expenses/ExpenseForm.jsx
import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal.jsx';
import { useApp } from '../../context/AppContext.jsx';

const PAYMENT_METHODS = ['Cash', 'UPI', 'Credit Card', 'Debit Card', 'Paytm', 'Net Banking'];

const emptyForm = { expense: '', category: '', paymentMethod: '', amount: '', date: '', notes: '' };

export default function ExpenseForm({ isOpen, onClose, editData = null }) {
  const { addExpense, updateExpense, categories } = useApp();
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editData) setForm({ ...editData, notes: editData.notes || '' });
    else setForm({ ...emptyForm, date: new Date().toISOString().split('T')[0] });
  }, [editData, isOpen]);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.expense || !form.amount || !form.category) return;
    if (editData) updateExpense(editData.id, form);
    else addExpense(form);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editData ? 'Edit Expense' : 'Add Expense'}>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Expense Name *</label>
            <input className="form-input" name="expense" placeholder="e.g. Pizza" value={form.expense} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Amount (₹) *</label>
            <input className="form-input" name="amount" type="number" placeholder="0" value={form.amount} onChange={handleChange} required min="1" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category *</label>
            <select className="form-input" name="category" value={form.category} onChange={handleChange} required>
              <option value="">Select category</option>
              {categories.map(c => <option key={c.id} value={c.name}>{c.icon} {c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Payment Method</label>
            <select className="form-input" name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
              <option value="">Select method</option>
              {PAYMENT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Expense Date *</label>
            <input className="form-input" name="date" type="date" value={form.date} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <input className="form-input" name="notes" placeholder="Optional notes" value={form.notes} onChange={handleChange} />
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary">
            {editData ? 'Update Payment' : 'Add Expense'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
