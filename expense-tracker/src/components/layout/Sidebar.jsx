// src/components/layout/Sidebar.jsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Tag,
  Receipt,
  PiggyBank,
  BarChart2,
  Settings,
  LogOut,
  Wallet,
} from "lucide-react";
import { useApp } from "../../context/AppContext.jsx"; // ✅ import useApp

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/Dashboard" },
  { label: "Categories", icon: Tag, path: "/categories" },
  { label: "Expenses", icon: Receipt, path: "/expenses" },
  { label: "Budgets", icon: PiggyBank, path: "/budgets" },
  { label: "Reports", icon: BarChart2, path: "/reports" },
];

const bottomItems = [{ label: "Settings", icon: Settings, path: "/settings" }];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useApp(); // ✅ get logout from context

  // ✅ FIX: properly clear data before navigating
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <h2>
          <span className="logo-icon">
            <Wallet size={18} color="#fff" />
          </span>
          ExpenseTrack
        </h2>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {navItems.map(({ label, icon: Icon, path }) => (
          <button
            key={path}
            className={`nav-item ${location.pathname === path ? "active" : ""}`}
            onClick={() => navigate(path)}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}

        <div className="nav-section-label" style={{ marginTop: 16 }}>
          Account
        </div>
        {bottomItems.map(({ label, icon: Icon, path }) => (
          <button
            key={path}
            className={`nav-item ${location.pathname === path ? "active" : ""}`}
            onClick={() => navigate(path)}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="sidebar-footer">
        <button className="nav-item" onClick={handleLogout}>
          {" "}
          {/* ✅ fixed */}
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
