// src/components/budgets/BudgetForm.jsx
import React, { useState } from 'react';
import Modal from '../common/Modal.jsx';
import { useApp } from '../../context/AppContext.jsx';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const YEARS = ['2024','2025','2026'];

export default function BudgetForm({ isOpen, onClose }) {
  const { addBudget, categories } = useApp();
  const [form, setForm] = useState({ category: '', amount: '', month: 'June', year: '2024' });

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.category || !form.amount) return;
    addBudget(form);
    setForm({ category: '', amount: '', month: 'June', year: '2024' });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Budget">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Budget Amount (₹) *</label>
          <input className="form-input" name="amount" type="number" placeholder="Enter budget amount" value={form.amount} onChange={handleChange} required min="1" />
        </div>

        <div className="form-group">
          <label className="form-label">Category *</label>
          <select className="form-input" name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select category</option>
            {categories.map(c => <option key={c.id} value={c.name}>{c.icon} {c.name}</option>)}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Month</label>
            <select className="form-input" name="month" value={form.month} onChange={handleChange}>
              {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Year</label>
            <select className="form-input" name="year" value={form.year} onChange={handleChange}>
              {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary">Save Budget</button>
        </div>
      </form>
    </Modal>
  );
}
