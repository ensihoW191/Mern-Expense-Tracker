# Expense Tracker (MERN Stack)

A full-stack personal finance management web application built with the **MERN stack (MongoDB, Express.js, React, Node.js)**. It enables users to securely register, manage custom income and expense categories, log financial transactions, filter records dynamically, and visualize spending patterns through interactive charts.

- **Live Frontend (Vercel):** [https://mern-expense-tracker-eight.vercel.app/](https://mern-expense-tracker-eight.vercel.app/)
- **Live Backend API (Render):** `https://mern-expense-tracker-r0gi.onrender.com`
- **GitHub Repository:** [https://github.com/ensihow191/Mern-Expense-Tracker](https://github.com/ensihow191/Mern-Expense-Tracker)

---

## Features

- **User Authentication & Profile Management**
  - JWT-based user registration and login with password hashing (`bcryptjs`).
  - Protected frontend routes (`AuthRoute`) and backend middleware (`isAuth`).
  - View and update user profile details (`username`, `email`) and securely change passwords.
- **Category Management**
  - Create, list, edit, and delete custom categories categorized under `income` or `expense`.
- **Transaction Management**
  - Add, view, update, and delete income and expense transactions with amount, category, date, and optional description.
- **Dynamic Filtering & Analytics**
  - Filter transactions by start date, end date, transaction type (`income`/`expense`), and category.
  - Real-time **Income vs. Expense Doughnut Chart** built with Chart.js.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Headless UI, Heroicons, React Icons |
| **State & Data Fetching** | Redux Toolkit, TanStack React Query, Axios |
| **Forms & Validation** | Formik, Yup |
| **Data Visualization** | Chart.js, `react-chartjs-2` |
| **Backend** | Node.js, Express.js, `express-async-handler`, CORS, dotenv |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Authentication** | JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **Deployment** | Vercel (Frontend), Render (Backend), MongoDB Atlas (Database) |

---

## Project Structure

```text
Expense-Tracker/
├── backend/
│   ├── controllers/        # Business logic for users, categories, and transactions
│   ├── middlewares/        # JWT authentication (isAuth) & global error handler
│   ├── model/              # Mongoose schemas (User.js, Category.js, Transaction.js)
│   ├── routes/             # Express API routes (userRouter, categoryRouter, transactionRouter)
│   ├── app.js              # Express app configuration & MongoDB connection
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/     # Modular UI components (Alert, Auth, Category, Home, Navbar, Transactions, Users)
│   │   ├── redux/          # Auth state slice and store configuration
│   │   ├── services/       # Axios API service calls
│   │   └── utils/          # LocalStorage token helpers
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md