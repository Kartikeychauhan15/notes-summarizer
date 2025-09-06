# Notes Summarizer

A web application to upload, paste, or type notes and generate concise summaries. Built with React (frontend) and Node.js/Express (backend).

## Features

- Upload text files or paste/type notes
- Generate summaries using backend logic
- Copy, download, or share summaries via email
- Using groq api in it for AI integration.

## Project Structure

```
notes-summarizer/
│
├── backend/         # Node.js/Express backend
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── ...
│
├── frontend/        # React frontend (Vite)
│   ├── src/
│   ├── public/
│   ├── App.jsx
│   └── ...
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Usage

1. Start both backend and frontend servers.
2. Open the frontend in your browser (usually at `http://localhost:5173`).
3. Upload or paste your notes and