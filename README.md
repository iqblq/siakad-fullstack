# SIAKAD — Student Data Management Information System

Fullstack academic & student data management web application built as the final capstone project for the **Web Development with Node.js & React** program at **BPVP Banda Aceh (Ministry of Manpower RI)**.

## Tech Stack
- **Frontend:** React, Tailwind CSS, SWR, Axios
- **Backend:** Node.js, Express.js v5 (REST API), CORS
- **Database:** MySQL (`mysql2`, database `db_siswa`)

## Key Features
- Real-time student analytics dashboard
- Dual-view data explorer (Table & Card Grid)
- Live multi-filter search
- Full CRUD with server-side & client-side validation
- Export student records to CSV and JSON

## Local Setup
1. Create a MySQL database named `db_siswa` and configure credentials in `backend/db.js`.
2. Start the backend API:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. Start the frontend app:
   ```bash
   cd frontend
   npm install
   npm start
   ```

---
Built by **Muhammad Iqbal** ([Portfolio](https://iqblq.github.io/iqblq-portfolio/) · [LinkedIn](https://www.linkedin.com/in/iqblq/))
