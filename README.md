SDS Portal - Fullstack (Frontend + Backend)


# ⚡ SDS Portal – Fullstack Project

This repository contains the **complete SDS Portal Web Application**, developed as part of a club selection task.  
It is a **full-stack system** that manages **Events**, **Members**, **Projects**, and **Reports** for the **Software Development Section (SDS)**.

---

## 🧠 Overview

The project is built with two main layers:

### 🖥️ Frontend  
Developed using **React (Vite)** integrated with **Firebase**, the frontend provides an interactive and responsive user interface.  
It allows **Admin** and **Faculty** users to easily manage portal data such as events, projects, reports, and members.

### ⚙️ Backend  
The backend is powered by **Node.js** and **Express.js**, connected with **Firebase Firestore** for data storage and **Cloudinary** for file and image management.  
It handles all **REST API requests**, including authentication, CRUD operations, and media uploads.

### ✨ Key Features
- Manage all **Events, Members, Projects, and Reports** with full CRUD operations  
- Upload and store **images** (events, members, projects) via **Cloudinary**  
- Upload and manage **reports** (PDFs or documents)  
- Scalable structure for **Firebase authentication and role-based access**  

---

## 🏗️ Project Architecture

```plaintext
Frontend (React + Firebase)
        ↓
API Requests (Axios / Fetch)
        ↓
Backend (Node.js + Express)
        ↓
Firebase Firestore  ←→  Cloudinary
(Data Storage)         (Media Uploads)


Structure:
/backend  -> Express + Firestore + Cloudinary + Firebase Admin Auth
/frontend -> React + Vite frontend using Firebase client SDK

How to run locally:
1. Backend:
   cd backend
   npm install
   copy .env.example to .env and fill in CLOUDINARY and SERVICE_ACCOUNT_PATH
   place your Firebase serviceAccountKey.json at backend/ or set path in .env
   npm run dev

2. Frontend:
   cd frontend
   npm install
   edit src/firebaseConfig.js with your Firebase Web config
   npm run dev

Frontend runs at http://localhost:3000 (Vite) and backend at http://localhost:5000 by default.
Frontend makes API calls to /api/* (Vite dev server proxies by default to same host). If needed, configure proxy or use absolute backend URL in fetch calls.


