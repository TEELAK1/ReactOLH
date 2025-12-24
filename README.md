# 🎓 LearningHub - Professional Full-Stack LMS

LearningHub is a high-performance, scalable Learning Management System (LMS) designed for modern online education. Built with a robust **MERN (MongoDB, Express, React, Node.js)** stack, it offers a complete ecosystem for students to learn, instructors to teach, and administrators to oversee the entire platform.

---

## 🚀 Professional Tech Stack

### Frontend Architecture
- **React 19.2**: Utilizing the latest functional patterns and concurrent rendering.
- **Vite**: Ultra-fast build tool and development server.
- **React Router v7**: Advanced client-side routing with role-based protection.
- **Lucide React**: Premium, consistent iconography.
- **Design System**: Built with modern CSS Variables, supporting **Dynamic Glassmorphism** and a system-aware **Dark/Light Mode**.
- **Axios**: Centralized API client with interceptor support.

### Backend Architecture
- **Node.js & Express**: Event-driven architecture for high concurrency.
- **MongoDB & Mongoose**: Flexible document-based data modeling.
- **JWT Security**: State-of-the-art authentication using JSON Web Tokens with `httpOnly` cookie storage.
- **Security Middleware Suite**: 
    - `Helmet`: Secure HTTP headers.
    - `XSS-Clean`: Front-line defense against Cross-Site Scripting.
    - `Express-Rate-Limit`: Brute-force protection.
    - `HPP`: Protection against HTTP Parameter Pollution.
    - `CORS`: Controlled resource sharing across origins.

---

## 🏛️ System Architecture & Data Flow

### 1. The Core Infrastructure
The application follows a **Monolithic Split** architecture. The frontend is a Single Page Application (SPA) that communicates with a RESTful API.

### 2. Data Hierarchy (The Learning Flow)
```text
Course 
  ├── Units (Modules)
  │     └── Lessons (Chapters)
  │           ├── Video/Text Content
  │           ├── Downloadable Materials
  │           └── Quiz/Questions
  └── Global Course Quiz
```

### 3. State Management
- **AuthContext**: Manages user authentication, persistent login, and role-based permissions throughout the app.
- **ThemeContext**: Manages systemic look-and-feel (Light/Dark mode) using CSS variable injection.

---

## 🛠️ Key Features

### 👨‍🎓 Student Experience
- **Smart Dashboard**: Real-time progress tracking and "Continue Learning" shortcuts.
- **Pro Course Player**: A sophisticated video/text player with integrated resources and curriculum navigation.
- **Achievement System**: Visual feedback on learning milestones.

### 👨‍🏫 Instructor Suite
- **Advanced Curriculum Builder**: Create complex course structures with Units and Lessons.
- **Resource Management**: Upload PDFs, documents, and useful links for students.
- **Financial Analytics**: Track revenue, student count, and course ratings at a glance.

### 🔐 Security & Operations
- **Role-Based Access Control (RBAC)**: Fine-grained permissions for Students, Instructors, and Admins.
- **Input Sanitization**: Total protection from malicious script injections.

---

## � Folder Structure

```text
├── src/                          # FRONTEND (React)
│   ├── components/
│   │   ├── common/              # Reusable Assets (Buttons, Spinners)
│   │   ├── courses/             # Public Course Listings
│   │   ├── dashboard/           # Specialized UIs (Admin, Instructor, Student)
│   │   └── layout/             # Navbar, Protected Routes
│   ├── context/                # Global State (Auth, Theme)
│   ├── pages/                  # Top-level Page Components
│   └── index.css               # Design System & Styling
│
├── server/                      # BACKEND (Node/Express)
│   ├── controllers/            # Logic for handle requests
│   ├── models/                 # Database Schemas (Mongoose)
│   ├── routes/                 # API Endpoint Definitions
│   ├── middleware/             # Logic applied before reaching controllers (Auth)
│   └── seed.js                 # Initial setup scripts
```

---

## ⚙️ Professional Setup Instructions

### 1. Environment Synchronization
Ensure you have Node.js (v18+) and MongoDB installed.

### 2. Dependency Installation
Run from the root directory:
```bash
npm install                     # Install frontend & dev tools
cd server && npm install        # Install backend engine
cd ..
```

### 3. Environment Configuration
Create a `.env` file inside the `server/` folder:
```env
MONGO_URI=your_mongodb_cluster_uri
PORT=5000
JWT_SECRET=use_a_strong_random_string
NODE_ENV=development
```

### 4. Database Initialization (Seeding)
```bash
node server/seed.js             # Generates Default Admin
node server/seedCourses.js      # Generates Sample Curriculum
```

### 5. Launch Protocol
We use **Concurrently** to power both engines with a single command:
```bash
npm run dev
```

---

## 📝 GitHub Deployment Guide

Follow these steps to upload your project to GitHub professionally:

1. **Clean up**: Ensure you don't have large files or unnecessary logs.
2. **Initialize Git**:
   ```bash
   git init
   ```
3. **Commit Changes**:
   ```bash
   git add .
   git commit -m "feat: complete LMS platform architecture and management system"
   ```
4. **Link to GitHub**:
   - Create a new repository on [GitHub](https://github.com/new).
   - Link your local code:
     ```bash
     git remote add origin https://github.com/YOUR_USERNAME/learning-hub.git
     git branch -M main
     git push -u origin main
     ```

---

**Built by Senior Dev Strategy for Next-Gen Education.**
