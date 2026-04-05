# 🚀 Finance Data Processing Backend

A backend system for managing financial records with role-based access control and insightful dashboard analytics.

---

## 🧠 Overview

This project is designed to handle financial data efficiently while demonstrating strong backend engineering principles such as:

* Clean architecture
* Proper data modeling
* Role-based access control
* Aggregation and analytics
* Validation and error handling

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JavaScript

---

## 📁 Project Structure

```
src/
 ├── controllers/
 ├── models/
 ├── routes/
 ├── middleware/
 ├── config/
 └── app.js
```

---

## 🔐 Roles & Access Control

| Role    | Permissions             |
| ------- | ----------------------- |
| Viewer  | Read-only access (GET)  |
| Analyst | Read + Dashboard access |
| Admin   | Full CRUD access        |

---

## 📌 Features

### ✅ Financial Record Management

* Create, Read, Update, Delete records
* Fields: amount, type (income/expense), category, date, note

### ✅ Filtering & Querying

* Filter by type, category, date range

### ✅ Dashboard Analytics

* Total income
* Total expenses
* Net balance
* Category-wise breakdown
* Recent transactions

### ✅ Role-Based Access Control

* Middleware-based authorization
* Secure route handling

### ✅ Validation & Error Handling

* Required field validation
* Proper status codes
* Graceful error responses

---

## 🚀 API Endpoints

### 🔹 Records

* **POST** `/api/records` → Create record
* **GET** `/api/records` → Get all records
* **PUT** `/api/records/:id` → Update record
* **DELETE** `/api/records/:id` → Delete record

---

### 🔹 Dashboard

* **GET** `/api/dashboard` → Get analytics summary

---

## 🧪 Example Request

### Create Record

```
POST /api/records
```

```json
{
  "amount": 5000,
  "type": "income",
  "category": "salary",
  "note": "monthly salary"
}
```

---

## 📊 Example Dashboard Response

```json
{
  "totalIncome": 5000,
  "totalExpense": 0,
  "netBalance": 5000,
  "categoryBreakdown": [
    { "_id": "salary", "total": 5000 }
  ],
  "recentTransactions": []
}
```

---

## ⚙️ Setup Instructions

```bash
git clone <repo-url>
cd project
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

## 💡 Assumptions

* Each request is associated with a single user (mocked authentication)
* Role-based access is handled via middleware
* MongoDB ObjectId is used for user identification

---

## ⚖️ Tradeoffs

* Used mock authentication instead of full JWT implementation for simplicity
* Focused on clarity and structure over production-level complexity

---

## ✨ Additional Improvements

* Pagination support (can be extended)
* Sorting and advanced filtering
* Scalable folder structure
* Clean separation of concerns

---

## 💪 Conclusion

This project demonstrates a structured and thoughtful approach to backend development, focusing on scalability, maintainability, and real-world problem solving.

---

🔥 *Built with a focus on clean code and backend engineering best practices.*
