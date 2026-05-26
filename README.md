# AI Resume Builder

A beginner-friendly full-stack AI Resume Builder built with React, Tailwind CSS, Express, MongoDB, and Ollama.

## Project structure

```text
ai-resume-builder/
├── frontend/   # React + Vite + Tailwind CSS
├── backend/    # Express + MongoDB + Ollama integration
└── package.json
```

## Features

- Multi-step resume form
- Live resume preview
- Multiple resume templates
- Save, edit, fetch, and delete resumes
- Local AI content enhancement through Ollama
- PDF export
- Dark and light mode
- Multiple resume versions

## Step-by-step setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a backend environment file:

   Copy `backend/.env.example` to `backend/.env` and adjust values if needed.

3. Start MongoDB locally.

4. Start Ollama locally and pull a model:

   ```bash
   ollama pull falcon
   ollama run falcon
   ```

5. Start the app:

   ```bash
   npm run dev
   ```

6. Open the frontend at `http://localhost:5173`.

## Frontend overview

- `frontend/src/pages/HomePage.jsx`: landing page and saved resumes dashboard
- `frontend/src/pages/BuilderPage.jsx`: multi-step editor and live preview
- `frontend/src/pages/PreviewPage.jsx`: dedicated preview screen
- `frontend/src/context/ResumeContext.jsx`: shared state, API calls, AI enhancement, theme
- `frontend/src/components/...`: reusable UI pieces

## Backend overview

- `backend/src/models/Resume.js`: Mongoose schema
- `backend/src/controllers/resumeController.js`: CRUD logic
- `backend/src/controllers/aiController.js`: local AI enhancement endpoint
- `backend/src/services/ollamaService.js`: talks to Ollama
- `backend/src/routes/*.js`: API routes

## REST API

- `GET /api/resumes`
- `GET /api/resumes/:id`
- `POST /api/resumes`
- `PUT /api/resumes/:id`
- `DELETE /api/resumes/:id`
- `POST /api/ai/enhance`

## Notes

- The frontend shows your local draft even if the backend is not connected yet.
- AI enhancement needs Ollama running locally.
- PDF export works from the preview panel.
