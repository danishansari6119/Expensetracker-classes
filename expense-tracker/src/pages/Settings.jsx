// src/pages/Settings.jsx
import React, { useState } from 'react';

export default function Settings() {
  const [profile, setProfile] = useState({ name: 'danish ansari', email: 'danish@example.com', currency: 'INR' });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    // TODO: Connect to Java Spring Boot API → PUT /api/user/profile
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ maxWidth: 560 }}>
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header"><span className="card-title">Profile Settings</span></div>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Currency</label>
            <select className="form-input" value={profile.currency} onChange={e => setProfile(p => ({ ...p, currency: e.target.value }))}>
              <option value="INR">INR (₹) - Indian Rupee</option>
              <option value="USD">USD ($) - US Dollar</option>
              <option value="EUR">EUR (€) - Euro</option>
            </select>
          </div>

          {saved && (
            <div style={{ background: 'var(--success-light)', color: 'var(--success)', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16 }}>
              ✅ Settings saved successfully!
            </div>
          )}

          <button type="submit" className="btn btn-primary">Save Changes</button>
        </form>
      </div>

      <div className="card">
        <div className="card-header"><span className="card-title">Change Password</span></div>
        <form onSubmit={e => { e.preventDefault(); alert('Password change coming soon!'); }}>
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input className="form-input" type="password" placeholder="Enter current password" />
          </div>
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input className="form-input" type="password" placeholder="Enter new password" />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input className="form-input" type="password" placeholder="Confirm new password" />
          </div>
          <button type="submit" className="btn btn-ghost">Update Password</button>
        </form>
      </div>
    </div>
  );
}
