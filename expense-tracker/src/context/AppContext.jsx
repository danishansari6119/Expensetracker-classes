// src/context/AppContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();
const BASE_URL = "http://localhost:8082";

export function AppProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const storedId = localStorage.getItem("userId");
    if (storedId) {
      setUserId(storedId);
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      fetchAllData(userId);
    } else {
      setExpenses([]);
      setBudgets([]);
      setCategories([]);
      setLoading(false);
    }
  }, [userId]);

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  });

  const fetchAllData = async (uid) => {
    const id = uid || localStorage.getItem("userId");
    if (!id) return;
    setLoading(true);
    try {
      const [expRes, budRes, catRes] = await Promise.all([
        fetch(`${BASE_URL}/api/getallexpenses/${id}`, {
          headers: authHeaders(),
        }),
        fetch(`${BASE_URL}/api/getallbudgets/${id}`, {
          headers: authHeaders(),
        }),
        fetch(`${BASE_URL}/api/getallcategory/${id}`, {
          headers: authHeaders(),
        }),
      ]);
      setExpenses(await expRes.json());
      setBudgets(await budRes.json());
      setCategories(await catRes.json());
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("fullName");
    localStorage.removeItem("email");
    setUserId(null);
  };

  const getUid = () => localStorage.getItem("userId");

  const addExpense = async (expense) => {
    const id = getUid();
    try {
      const res = await fetch(`${BASE_URL}/api/addexpense`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          ...expense,
          amount: Number(expense.amount),
          userId: Number(id),
        }),
      });
      if (res.ok) fetchAllData(id);
    } catch (err) {
      console.error("Failed to add expense:", err);
    }
  };

  const updateExpense = async (id, updated) => {
    const uid = getUid();
    try {
      const res = await fetch(`${BASE_URL}/api/updateexpense/${id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({
          ...updated,
          amount: Number(updated.amount),
          userId: Number(uid),
        }),
      });
      if (res.ok) fetchAllData(uid);
    } catch (err) {
      console.error("Failed to update expense:", err);
    }
  };

  const deleteExpense = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/deleteexpense/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (res.ok) setExpenses((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error("Failed to delete expense:", err);
    }
  };

  const addBudget = async (budget) => {
    const id = getUid();
    try {
      const res = await fetch(`${BASE_URL}/api/addbudget`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          ...budget,
          amount: Number(budget.amount),
          userId: Number(id),
        }),
      });
      if (res.ok) fetchAllData(id);
    } catch (err) {
      console.error("Failed to add budget:", err);
    }
  };

  const updateBudget = async (id, updated) => {
    const uid = getUid();
    try {
      const res = await fetch(`${BASE_URL}/api/updatebudget/${id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({
          ...updated,
          amount: Number(updated.amount),
          userId: Number(uid),
        }),
      });
      if (res.ok) fetchAllData(uid);
    } catch (err) {
      console.error("Failed to update budget:", err);
    }
  };

  const deleteBudget = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/deletebudget/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (res.ok) setBudgets((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error("Failed to delete budget:", err);
    }
  };

  const addCategory = async (category) => {
    const id = getUid();
    try {
      const res = await fetch(`${BASE_URL}/api/addcategory`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          ...category,
          userId: Number(id),
        }),
      });
      if (res.ok) fetchAllData(id);
    } catch (err) {
      console.error("Failed to add category:", err);
    }
  };

  const deleteCategory = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/deletecategory/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (res.ok) setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Failed to delete category:", err);
    }
  };

  const totalBudget = budgets.reduce((sum, b) => sum + Number(b.amount), 0);
  const totalExpense = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const remainingBudget = totalBudget - totalExpense;

  return (
    <AppContext.Provider
      value={{
        expenses,
        budgets,
        categories,
        loading,
        totalBudget,
        totalExpense,
        remainingBudget,
        addExpense,
        updateExpense,
        deleteExpense,
        addBudget,
        updateBudget,
        deleteBudget,
        addCategory,
        deleteCategory,
        fetchAllData,
        setUserId,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
