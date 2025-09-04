# 📘 Grade Management System

A **MERN Stack** project that allows uploading student data (CSV/Excel), managing student records, and tracking upload history.  
Built with **React (Vite)** frontend, **Express.js** backend, and **MongoDB** database.

---

## 🚀 Features

- Upload CSV/Excel files containing student data.
- Store uploaded files in MongoDB with metadata (filename, size, type, etc.).
- Parse student data and save into the database.
- Manage students (View, Edit, Delete).
- Track upload history of files.
- Responsive UI with modern design.

---

## 📂 Project Structure

```
Grade-Management-System/
│── backend/          # Express + MongoDB backend
│── frontend/         # React + Vite frontend
│── README.md         # Project documentation
```

---

## 🔧 Setup Environment Variables

### Backend (`.env`)

Create a `.env` file inside the **backend** folder and add:

```env
PORT=3000
MONGOOSE_URL=your_mongodb_connection_string
```

⚠️ **Note:** Replace `your_mongodb_connection_string` with your actual MongoDB Atlas connection string.

---

## 🛠 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/grade-management-system.git
cd grade-management-system
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
npm start
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 📌 Usage

- Visit `http://localhost:5173` for frontend (Vite default port).
- Backend runs on `http://localhost:3000`.
- Upload a CSV/Excel file → Students will be stored in DB → Upload history is saved.

---

## 🛠 Tech Stack

- **Frontend:** React (Vite), TailwindCSS
- **Backend:** Node.js, Express.js, Multer
- **Database:** MongoDB (Mongoose)
- **Other:** Axios, XLSX for parsing files

---

## 📄 License

This project is licensed under the MIT License.
