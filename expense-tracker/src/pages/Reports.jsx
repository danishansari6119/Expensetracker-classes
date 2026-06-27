// src/pages/Reports.jsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Download } from "lucide-react"; // ✅ add icon import
import { useApp } from "../context/AppContext.jsx";

const COLORS = [
  "#f59e0b",
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#6b7280",
];

export default function Reports() {
  const { expenses, totalExpense, totalBudget } = useApp();

  // Category breakdown
  const catMap = {};
  expenses.forEach((e) => {
    catMap[e.category] = (catMap[e.category] || 0) + Number(e.amount);
  });
  const categoryData = Object.entries(catMap)
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount);

  // Payment method breakdown
  const payMap = {};
  expenses.forEach((e) => {
    const key = e.paymentMethod || "Other";
    payMap[key] = (payMap[key] || 0) + Number(e.amount);
  });
  const payData = Object.entries(payMap).map(([name, value]) => ({
    name,
    value,
  }));

  // csv 
  const downloadCSV = () => {
    // Define CSV headers
    const headers = [
      "Date",
      "Expense",
      "Category",
      "Payment Method",
      "Amount",
      "Notes",
    ];

    // Convert each expense row into a CSV-safe line
    const rows = expenses.map((e) =>
      [
        e.date,
        `"${(e.expense || "").replace(/"/g, '""')}"`, // escape quotes
        `"${(e.category || "").replace(/"/g, '""')}"`,
        `"${(e.paymentMethod || "").replace(/"/g, '""')}"`,
        e.amount,
        `"${(e.notes || "").replace(/"/g, '""')}"`,
      ].join(","),
    );

    // Combine headers + rows
    const csvContent = [headers.join(","), ...rows].join("\n");

    // Create a downloadable blob
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    // Trigger download
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `expense-report-${new Date().toISOString().slice(0, 10)}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* Header row with Download button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h2 style={{ fontSize: 17, fontWeight: 700 }}>Reports</h2>
        <button className="btn btn-primary" onClick={downloadCSV}>
          <Download size={16} /> Download CSV
        </button>
      </div>

      {/* KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
          marginBottom: 24,
        }}
      >
        {[
          {
            label: "Total Budget",
            value: `₹${totalBudget.toLocaleString("en-IN")}`,
            color: "var(--primary)",
          },
          {
            label: "Total Spent",
            value: `₹${totalExpense.toLocaleString("en-IN")}`,
            color: "var(--danger)",
          },
          {
            label: "Budget Used",
            value: `${totalBudget > 0 ? Math.round((totalExpense / totalBudget) * 100) : 0}%`,
            color: "var(--warning)",
          },
          {
            label: "No. of Expenses",
            value: expenses.length,
            color: "var(--success)",
          },
        ].map((k) => (
          <div key={k.label} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: k.color }}>
              {k.value}
            </div>
            <div
              style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}
            >
              {k.label}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">Spending by Category</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={categoryData}
              margin={{ top: 5, right: 10, bottom: 30, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10 }}
                angle={-25}
                textAnchor="end"
              />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `₹${v / 1000}k`}
              />
              <Tooltip
                formatter={(v) => [`₹${v.toLocaleString("en-IN")}`, "Amount"]}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Payment Methods</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={payData}
                cx="50%"
                cy="45%"
                outerRadius={85}
                dataKey="value"
                paddingAngle={3}
              >
                {payData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
              <Legend iconType="circle" iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category breakdown table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Category Breakdown</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Category</th>
              <th>Expenses</th>
              <th>Total Amount</th>
              <th>% of Total</th>
            </tr>
          </thead>
          <tbody>
            {categoryData.map((c, i) => (
              <tr key={c.name}>
                <td style={{ color: "var(--text-muted)" }}>{i + 1}</td>
                <td>
                  <span style={{ fontWeight: 600 }}>{c.name}</span>
                </td>
                <td>{expenses.filter((e) => e.category === c.name).length}</td>
                <td style={{ fontWeight: 700, color: "var(--danger)" }}>
                  ₹{c.amount.toLocaleString("en-IN")}
                </td>
                <td>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      style={{
                        flex: 1,
                        height: 6,
                        background: "var(--bg-main)",
                        borderRadius: 3,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${totalExpense > 0 ? ((c.amount / totalExpense) * 100).toFixed(0) : 0}%`,
                          background: COLORS[i % COLORS.length],
                          borderRadius: 3,
                        }}
                      />
                    </div>
                    <span
                      style={{ fontSize: 12, fontWeight: 600, minWidth: 32 }}
                    >
                      {totalExpense > 0
                        ? ((c.amount / totalExpense) * 100).toFixed(1)
                        : 0}
                      %
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
