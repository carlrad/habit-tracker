# HabitFlow - Habit Tracker

A modern habit tracking application built with React, FastAPI, and Tailwind CSS.

## Tech Stack

**Frontend:**

- React + Vite
- Tailwind CSS
- shadcn/ui components
- React Router

**Backend:**

- FastAPI (Python)
- PostgreSQL (via Supabase)
- Stripe (payments)

## Local Development

### Prerequisites

- Node.js 18+
- Python 3.9+

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

### Backend Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend runs at `http://localhost:8000`

API docs available at `http://localhost:8000/docs`

## Project Structure

```
habit-tracker/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── lib/
│   └── package.json
├── backend/           # FastAPI application
│   ├── app/
│   │   └── main.py
│   └── requirements.txt
└── README.md
```

## License

MIT
