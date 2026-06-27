// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext.jsx";
import Layout from "./components/layout/Layout.jsx";

// Pages
import Dashboard from "./pages/Dashboard.jsx";
import Expenses from "./pages/Expenses.jsx";
import Budgets from "./pages/Budgets.jsx";
import Categories from "./pages/Categories.jsx";
import Reports from "./pages/Reports.jsx";
import Settings from "./pages/Settings.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";

function AppPage({ children }) {
  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          {/* Auth pages (no sidebar) */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Main app pages (with sidebar) */}
          <Route
            path="/dashboard"
            element={
              <AppPage>
                <Dashboard />
              </AppPage>
            }
          />
          <Route
            path="/expenses"
            element={
              <AppPage>
                <Expenses />
              </AppPage>
            }
          />
          <Route
            path="/budgets"
            element={
              <AppPage>
                <Budgets />
              </AppPage>
            }
          />
          <Route
            path="/categories"
            element={
              <AppPage>
                <Categories />
              </AppPage>
            }
          />
          <Route
            path="/reports"
            element={
              <AppPage>
                <Reports />
              </AppPage>
            }
          />
          <Route
            path="/settings"
            element={
              <AppPage>
                <Settings />
              </AppPage>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
