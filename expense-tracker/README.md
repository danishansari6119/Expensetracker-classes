# 💸 Expense Tracker — React Frontend

A clean, beginner-friendly React frontend built to be easily connected to a Java Spring Boot backend.

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── layout/          → Sidebar, Topbar, Layout wrapper
│   ├── expenses/        → ExpenseTable, ExpenseForm (modal)
│   ├── budgets/         → BudgetForm (modal)
│   └── common/          → Modal, ConfirmModal, CategoryBadge
├── context/
│   └── AppContext.js    → ALL global state lives here (replace with API calls)
├── pages/
│   ├── Dashboard.js     → Main dashboard with charts
│   ├── Expenses.js      → Full expenses list
│   ├── Budgets.js       → Budget cards with progress bars
│   ├── Categories.js    → Category management
│   ├── Reports.js       → Charts and analytics
│   ├── Settings.js      → Profile settings
│   ├── Login.js         → Login page
│   ├── ForgotPassword.js
│   └── ResetPassword.js
├── index.css            → All CSS styles (variables, components)
└── App.js               → Routes config
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the app
```bash
npm start
```
Opens at **http://localhost:3000**

---

## 🔗 Connecting to Java Spring Boot Backend

All the API connection points are in **`src/context/AppContext.js`**.

### Step 1 — Replace dummy state with API calls

Example: change `addExpense` to call your Spring Boot API:

```js
// BEFORE (dummy state)
const addExpense = (expense) => {
  setExpenses(prev => [{ ...expense, id: Date.now() }, ...prev]);
};

// AFTER (real API call)
const addExpense = async (expense) => {
  const res = await fetch('http://localhost:8080/api/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  });
  const saved = await res.json();
  setExpenses(prev => [saved, ...prev]);
};
```

### Step 2 — Suggested Java Spring Boot API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Add new expense |
| PUT | /api/expenses/{id} | Update expense |
| DELETE | /api/expenses/{id} | Delete expense |
| GET | /api/budgets | Get all budgets |
| POST | /api/budgets | Add new budget |
| DELETE | /api/budgets/{id} | Delete budget |
| GET | /api/categories | Get all categories |
| POST | /api/categories | Add new category |
| DELETE | /api/categories/{id} | Delete category |
| POST | /api/auth/login | Login |
| POST | /api/auth/forgot-password | Send reset email |
| POST | /api/auth/reset-password | Reset password |

### Step 3 — Handle CORS in Spring Boot

In your Spring Boot application, add this to allow React dev server:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:3000")
            .allowedMethods("GET", "POST", "PUT", "DELETE");
    }
}
```

---

## 🛠 Tech Stack

- **React 18** — UI framework
- **React Router v6** — Page routing
- **Recharts** — Charts and graphs
- **Lucide React** — Icons
- **Pure CSS** — No Tailwind, easy to customize

---

## 📝 Notes for Beginners

- All styles are in `src/index.css` using CSS variables — easy to change colors
- The `AppContext.js` file is the single source of truth — one place to connect APIs
- Every page is a simple React component in `src/pages/`
- Forms use controlled components (React state manages input values)
