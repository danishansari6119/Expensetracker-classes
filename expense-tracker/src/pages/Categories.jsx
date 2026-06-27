// src/pages/Categories.jsx
import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import Modal from '../components/common/Modal.jsx';
import ConfirmModal from '../components/common/ConfirmModal.jsx';

const COLORS_OPTIONS = ['#f59e0b','#3b82f6','#10b981','#8b5cf6','#ec4899','#06b6d4','#ef4444','#6b7280','#f97316'];
const ICONS = ['🍔','✈️','💊','💡','🛒','🥦','📦','🎬','🎓','💼','🏠','🚗'];

export default function Categories() {
  const { categories, addCategory, deleteCategory, expenses } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ name: '', color: '#3b82f6', icon: '📦' });

  const getCount = (name) => expenses.filter(e => e.category === name).length;
  const getTotal = (name) => expenses.filter(e => e.category === name).reduce((s, e) => s + e.amount, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    addCategory(form);
    setForm({ name: '', color: '#3b82f6', icon: '📦' });
    setShowAdd(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>Categories</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{categories.length} categories configured</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}> 
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
        {categories.map(c => (
          <div key={c.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: c.color + '22', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0
            }}>
              {c.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{c.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                {getCount(c.name)} expenses · ₹{getTotal(c.name).toLocaleString('en-IN')}
              </div>
            </div>
            <button
              className="btn btn-sm btn-icon"
              style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: 'none', flexShrink: 0 }}
              onClick={() => setDeleteId(c.id)}
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>

      {/* Add Category Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Category">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Category Name *</label>
            <input className="form-input" placeholder="e.g. Entertainment" value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Pick Icon</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {ICONS.map(icon => (
                <button key={icon} type="button"
                  onClick={() => setForm(p => ({ ...p, icon }))}
                  style={{
                    width: 40, height: 40, borderRadius: 8, border: `2px solid ${form.icon === icon ? 'var(--primary)' : 'var(--border)'}`,
                    background: 'var(--bg-main)', fontSize: 20, cursor: 'pointer'
                  }}>
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Pick Color</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {COLORS_OPTIONS.map(color => (
                <button key={color} type="button"
                  onClick={() => setForm(p => ({ ...p, color }))}
                  style={{
                    width: 32, height: 32, borderRadius: '50%', background: color,
                    border: `3px solid ${form.color === color ? '#000' : 'transparent'}`, cursor: 'pointer'
                  }} />
              ))}
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Add Category</button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteCategory(deleteId)}
        message="Delete this category? Existing expenses won't be affected."
      />
    </div>
  );
}
