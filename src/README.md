# HRMS Lite – Full Stack Assignment

## Overview
A lightweight HRMS application to manage employees and track attendance.

## Tech Stack
- Frontend: React (Vite)
- Backend: FastAPI
- Database: SQLite
- Deployment: Vercel (Frontend), Railway (Backend)

## Features
- Add, list, and delete employees
- Mark attendance (Present / Absent)
- View attendance per employee
- Validations & error handling

## Setup (Local)
### Backend
pip install -r requirements.txt  
uvicorn app.main:app --reload

### Frontend
npm install  
npm run dev

## Live URLs
<!-- - Frontend: <LIVE_URL> -->
<!-- - Backend: <API_URL> -->

## Assumptions
- Single admin
- No authentication
