# SaaS ERP Task Manager

A full-stack ERP system built with **Angular (frontend)**, **FastAPI (backend)**, and **PostgreSQL**.

This project manages users, tasks, projects, purchase requests, and analytics dashboards with role-based access (Admin / Employee).

---

## Tech Stack

### Frontend
- Angular
- TypeScript
- Chart.js
- RxJS

### Backend
- FastAPI
- SQLAlchemy
- Alembic
- PostgreSQL
- JWT Authentication (python-jose)

---

## Features

### Authentication
- User registration
- Login with JWT token
- Role-based access (Admin / Employee)
- Persistent session with localStorage

### Task Management
- Create tasks
- View tasks
- Update tasks
- Delete tasks

### Project Management
- Create projects
- View projects with task counts
- Update projects
- Delete projects

### Purchase Requests
- Create purchase requests
- Approve / manage requests
- Status tracking (pending / approved / rejected / paid)

### Analytics Dashboard
- Task analytics
- Project analytics
- Purchase request analytics
- Employee performance ranking
- Company statistics with charts (Chart.js)

---

## Project Structure
