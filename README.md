# THILINOMICE — SPI EDGE Event App

Mobile-first event booking app with realistic page-flip book interface.

## Quick Start

### 1. Backend
```bash
cd backend
npm install
npm start
# Runs on http://localhost:3001
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

## Admin Access
- URL: `http://localhost:5173/admin`
- Email: `admin@spiedge.com`
- Password: `Admin@123`

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, react-pageflip
- **Backend**: Node.js, Express, better-sqlite3
- **DB**: SQLite (auto-created as `backend/thilinomice.db`)

## Features
- Realistic page-flip book (react-pageflip)
- Select up to 2 sessions with glow effect
- User registration form
- Admin dashboard with submission table
- Editable page content via admin
- Mobile-optimized with touch support
