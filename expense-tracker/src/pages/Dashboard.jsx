// src/pages/Dashboard.jsx
import React, { useState } from "react";
import { Wallet, TrendingUp, TrendingDown, Plus, Search } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { useApp } from "../context/AppContext.jsx";
import ExpenseTable from "../components/expenses/ExpenseTable.jsx";
import ExpenseForm from "../components/expenses/ExpenseForm.jsx";

const COLORS = [
  "#f59e0b",
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#6b7280",
];

// Group expenses by category for pie chart
function getCategoryData(expenses) {
  const map = {};
  expenses.forEach((e) => {
    map[e.category] = (map[e.category] || 0) + Number(e.amount);
  });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
}

// Build real trend data from expenses grouped by date
function getTrendData(expenses) {
  const map = {};
  expenses.forEach((e) => {
    const date = e.date; // e.g. "2024-06-14"
    map[date] = (map[date] || 0) + Number(e.amount);
  });

  // Sort by date and return
  return Object.entries(map)
    .sort(([a], [b]) => new Date(a) - new Date(b))
    .map(([date, amount]) => ({
      date: new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      amount,
    }));
}

export default function Dashboard() {
  // added loading from context
  const { expenses, totalBudget, totalExpense, remainingBudget, loading } =
    useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Show loading spinner while fetching from backend
  if (loading) {
    return (
      <div
        style={{ padding: 60, textAlign: "center", color: "var(--text-muted)" }}
      >
        Loading your data...
      </div>
    );
  }

  const categoryData = getCategoryData(expenses);
  const trendData = getTrendData(expenses); // real trend data from DB
  const allCategories = ["All", ...new Set(expenses.map((e) => e.category))];

  // Get current month and year for display
  const now = new Date();
  const monthYear = now.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const filtered = expenses.filter((e) => {
    const matchSearch =
      e.expense.toLowerCase().includes(search.toLowerCase()) ||
      e.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || e.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div>
      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Wallet size={22} />
          </div>
          <div className="stat-info">
            <label>Total Budget</label>
            {/*  real totalBudget from DB */}
            <div className="amount">₹{totalBudget.toLocaleString("en-IN")}</div>
            <div className="sub">{monthYear}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red">
            <TrendingUp size={22} />
          </div>
          <div className="stat-info">
            <label>Total Expense</label>
            {/* ✅ real totalExpense from DB */}
            <div className="amount">
              ₹{totalExpense.toLocaleString("en-IN")}
            </div>
            <div className="sub">{monthYear}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">
            <TrendingDown size={22} />
          </div>
          <div className="stat-info">
            <label>Remaining Budget</label>
            {/* ✅ real remainingBudget from DB */}
            <div
              className="amount"
              style={{
                color: remainingBudget < 0 ? "var(--danger)" : "var(--success)",
              }}
            >
              ₹{remainingBudget.toLocaleString("en-IN")}
            </div>
            <div className="sub">{monthYear}</div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Pie Chart */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Expenses by Category</span>
          </div>
          {categoryData.length === 0 ? (
            <div
              style={{
                padding: 40,
                textAlign: "center",
                color: "var(--text-muted)",
              }}
            >
              No expenses yet
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="40%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    dataKey="value"
                    paddingAngle={3}
                  >
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
                </PieChart>
              </ResponsiveContainer>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  marginTop: 8,
                }}
              >
                {categoryData.map((d, i) => (
                  <div
                    key={d.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 12,
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          background: COLORS[i % COLORS.length],
                          display: "inline-block",
                        }}
                      />
                      <span style={{ color: "var(--text-muted)" }}>
                        {d.name}
                      </span>
                    </div>
                    {/* ✅ guard against divide by zero */}
                    <span style={{ fontWeight: 600 }}>
                      {totalExpense > 0
                        ? Math.round((d.value / totalExpense) * 100)
                        : 0}
                      %
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Trend Chart */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Expense Trend</span>
          </div>
          {trendData.length === 0 ? (
            <div
              style={{
                padding: 40,
                textAlign: "center",
                color: "var(--text-muted)",
              }}
            >
              No trend data yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart
                data={trendData}
                margin={{ top: 5, right: 10, bottom: 5, left: 0 }}
              >
                <defs>
                  <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11 }}
                  stroke="var(--border)"
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  stroke="var(--border)"
                  tickFormatter={(v) => `₹${v / 1000}k`}
                />
                <Tooltip
                  formatter={(v) => [
                    `₹${v.toLocaleString("en-IN")}`,
                    "Expense",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#colorAmt)"
                  dot={{ r: 4, fill: "#2563eb" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Expense Tracker Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Expense Tracker</span>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(true)}
          >
            <Plus size={16} /> Add Expense
          </button>
        </div>

        {/* Search */}
        <div className="search-bar">
          <Search size={15} color="var(--text-muted)" />
          <input
            placeholder="Search expense, category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filters */}
        <div className="filter-tabs">
          {allCategories.map((c) => (
            <button
              key={c}
              className={`filter-tab ${activeCategory === c ? "active" : ""}`}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* ✅ empty state if no expenses */}
        {filtered.length === 0 ? (
          <div
            style={{
              padding: 40,
              textAlign: "center",
              color: "var(--text-muted)",
            }}
          >
            No expenses found. Add your first expense!
          </div>
        ) : (
          <ExpenseTable expenses={filtered} />
        )}
      </div>

      <ExpenseForm isOpen={showAddForm} onClose={() => setShowAddForm(false)} />
    </div>
  );
}
