# Task Manager Application

A completely minimal, clean, and practical Task Manager app, built with a complete React (Vite) frontend and Node.js + Express backend.

## Tech Stack
- **Frontend**: React (Vite), Axios, clean minimal CSS, HTML elements.
- **Backend**: Node.js, Express, MongoDB (Mongoose).

## Folder Structure
- `frontend/`: Contains the React project (`src/components`, `src/services`, `src/App.jsx`, `src/main.jsx`).
- `backend/`: Contains the Express API project (`src/config`, `src/controllers`, `src/models`, `src/routes`, `src/middleware`, `src/server.js`).

## Prerequisites
- Node.js installed
- MongoDB installed and running on your local machine on default port (27017).

## Setup & Running

### Backend
1. Open terminal and navigate:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (see `.env.example`).
   ```bash
   cp .env.example .env
   ```
4. Start the server (uses nodemon):
   ```bash
   npm run dev
   ```
   *Runs on `http://localhost:5000`*

### Frontend
1. Open another terminal and navigate:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (see `.env.example`).
   ```bash
   cp .env.example .env
   ```
4. Start development server:
   ```bash
   npm run dev
   ```
   *Runs on `http://localhost:5173`*

## Features
- Complete CRUD implementation (Create, Read, Update, Delete flags).
- Proper API validation checks with unified JSON response objects structure wrapped with `{success:` true/false`}` payload format.
- Graceful error tracking and rendering in the UI.
- No flashy UI, heavily readable simple interface intended for assignment submissions.
