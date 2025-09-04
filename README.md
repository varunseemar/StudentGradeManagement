# 🎓 Student Grade Management System

A full-stack **MERN application** for managing student grades.  
It allows uploading student data via **Excel/CSV**, storing them in MongoDB, updating/deleting students, and tracking **upload history**.

---

## 🚀 Features

- 📤 **Upload Excel/CSV Files**  
  - Parse files with `xlsx`  
  - Store student records in MongoDB  
  - Track upload history (file name, number of students, upload date)

- 👨‍🎓 **Student Management**  
  - View all students  
  - Edit student details (marks, name)  
  - Delete student records  
  - Auto-calculated percentage field

- 📜 **Upload History**  
  - View previously uploaded files  
  - Shows students count + upload date

- 💻 **Frontend**  
  - Built with **React + Tailwind CSS**  
  - Tab-based navigation (Upload | Students | History)  
  - Modal for editing student details  
  - Message/alert system for success & errors

- ⚡ **Backend**  
  - RESTful API with **Express.js + MongoDB**  
  - File uploads handled with `multer`  
  - Data parsing with `xlsx`  
  - Mongoose for schema & validation  
  - Consistent JSON API responses

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- Axios
- Lucide Icons

**Backend**
- Node.js
- Express.js
- Multer (file upload)
- XLSX (Excel/CSV parsing)
- MongoDB + Mongoose

---

## 📂 Project Structure

```
StudentGradeManagement/
│── Backend/
│   ├── routes/
│   │   ├── student.routes.js
│   │   └── upload.routes.js
│   ├── schemas/
│   │   ├── student.schema.js
│   │   └── uploadHistory.schema.js
│   ├── middlewares/
│   │   └── uploadMiddleware.js
│   └── server.js
│
│── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header/
│   │   │   ├── UploadTab/
│   │   │   ├── StudentsTab/
│   │   │   ├── HistoryTab/
│   │   │   ├── EditStudentModal/
│   │   │   └── MessageDisplay/
│   │   ├── services/
│   │   │   ├── studentService.js
│   │   │   └── uploadService.js
│   │   └── pages/
│   │       └── Index.jsx
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/StudentGradeManagement.git
cd StudentGradeManagement
```

### 2️⃣ Backend Setup
```bash
cd Backend
npm install
```

Create a `.env` file:
```env
MONGO_URI=mongodb://localhost:27017/GradeManagement
PORT=5000
```

Run the backend:
```bash
npm start
```

### 3️⃣ Frontend Setup
```bash
cd Frontend
npm install
npm start
```

---

## 🌐 API Endpoints

### Students
- `GET /students` → Fetch all students  
- `PUT /students/:id` → Update a student  
- `DELETE /students/:id` → Delete a student  

### Upload
- `POST /upload` → Upload Excel/CSV file  
- `GET /upload` → Fetch upload history  
- `GET /upload/:id` → Get single upload details  
- `DELETE /upload/:id` → Delete an upload record  

---

## 📸 Screenshots (Optional)

- **Upload Tab** → Upload Excel/CSV  
- **Students Tab** → List, edit, delete students  
- **History Tab** → View past uploads  

---

## ✅ Future Improvements
- Authentication (Admin login)  
- Pagination & search for students  
- Graphs/Charts for student performance  
- File preview before uploading  

---

## 👨‍💻 Author
**Varun Seemar**  
- 💼 MERN Stack Developer  
- 📧 varun.seemar@example.com  
- 🌐 [LinkedIn](https://linkedin.com/in/varunseemar)
