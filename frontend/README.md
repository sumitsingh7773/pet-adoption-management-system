# 🐶 Pet Adoption Management System (MERN Stack)

A full-stack **Pet Adoption Management System** built using the **MERN stack**, where users can browse pets, apply for adoption, and administrators can manage pets and adoption requests efficiently.

---

## 📌 Project Overview

This application provides:
- A public interface for browsing pets available for adoption
- Secure user authentication and dashboards
- An admin panel for managing pets and adoption workflows
- Role-based access control using JWT authentication

---

## 🚀 Tech Stack

### Frontend
- React (Vite)
- Axios
- React Router DOM
- Chakra UI
- CSS

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer (Image Upload)

---

## 👥 User Roles & Features

### 👀 Visitor
- View list of available pets
- Search pets by name or breed
- Filter pets by type, breed, and age
- View pet details
- Pagination support

---

### 👤 User
- Register and Login
- Apply to adopt available pets
- View personal adoption applications
- Track adoption status:
  - Pending
  - Approved
  - Rejected

---

### 🛠️ Admin
- Add, edit, and delete pets
- Upload pet images
- View all adoption applications
- Approve or reject adoption requests
- Automatically update pet adoption status

---

## 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based authorization (User / Admin)
- Protected API routes
- Secure frontend routing

---

## 🖼️ Image Upload
- Pet images uploaded using Multer
- Images stored locally on the server
- Displayed on pet listings and detail pages

---




## .env(Backend)

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/petAdoption
JWT_SECRET=petadoptionsecret
