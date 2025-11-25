# Neon Task Manager (NELO Assessment)

This is a Vite + React + Tailwind Task Manager with a modern neon UI. It includes: login (sessionStorage), CRUD tasks, filters, debounced search, inline edit, simulated cron mail every 20 minutes, and localStorage persistence for tasks.

## How to run locally

1. Ensure Node.js (v18+) and npm are installed.
2. Clone or download this repository.
3. Install dependencies:
```bash
npm install
```
4. Run the dev server:
```bash
npm run dev
```
5. Open the app at the URL shown in the terminal (usually http://localhost:5173).

## Project structure

```
/src
 ├── components
 │     ├── TaskForm.jsx
 │     ├── TaskCard.jsx
 │     ├── TaskFilter.jsx
 │     ├── SearchBar.jsx
 │     └── Login.jsx
 ├── pages
 │     ├── LoginPage.jsx
 │     └── Dashboard.jsx
 ├── hooks
 │     └── useDebounce.js
 ├── utils
 │     └── cronMail.js
 ├── App.jsx
 └── main.jsx
```

## Notes for the NELO assessment
- The login uses `sessionStorage` to simulate a session. The app redirects to `/login` if not logged in.
- Tasks are persisted to `localStorage`.
- A simulated cron job logs pending-task reminders every 20 minutes (see `src/utils/cronMail.js`).
- Search uses a debounced hook (`src/hooks/useDebounce.js`) and performs partial, case-insensitive matches.

## Git & Demo instructions (copy these into terminal)
```bash
git init
git add .
git commit -m "Initial Neon Task Manager - NELO assessment"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

## Demo recording checklist (1-2 minutes)
1. Show login (enter any email/password).
2. Add a task (title, description, priority, due date).
3. Edit a task inline and save.
4. Toggle a task complete and undo.
5. Use filters (All / Completed / Pending / Priority).
6. Type into search to show debounced results.
7. Open browser console to show `[MAIL BOT]` logs (simulated cron).
8. Show GitHub repo with commits and the README.

