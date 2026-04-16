# BBOS — Business Builder Operating System

A mobile-first web app for entrepreneurs managing multiple businesses. Track ideas through stages, set monthly goals, manage tasks, plan with a calendar, and run weekly + monthly reviews.

Built with **React + Vite**, converted to Android APK via **Capacitor**.

---

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | React 18 + Vite 5 |
| Routing | React Router v6 |
| State | React Context + useReducer |
| Persistence | localStorage (device-native) |
| Styling | CSS variables, custom design system |
| Mobile | Capacitor 6 (Android APK) |

---

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

---

## Build for production (web)

```bash
npm run build
# Output: ./dist/
```

---

## Convert to Android APK (Capacitor)

### Prerequisites
- **Node.js** v18+
- **Android Studio** installed with Android SDK
- **Java 17+** (bundled with Android Studio)

### Steps

```bash
# 1. Build the web app
npm run build

# 2. Add Android platform (first time only)
npx cap add android

# 3. Sync web build into Android project
npx cap sync android

# 4. Open Android Studio
npx cap open android
```

In Android Studio:
- Wait for Gradle sync to complete
- Go to **Build → Build Bundle(s) / APK(s) → Build APK(s)**
- APK will be at: `android/app/build/outputs/apk/debug/app-debug.apk`

### Subsequent builds

```bash
npm run build && npx cap sync android
# Then build APK from Android Studio as above
```

---

## Project structure

```
bbos/
├── public/
│   └── icon.svg
├── src/
│   ├── components/
│   │   ├── BottomNav.jsx / .css
│   │   ├── AddBusinessModal.jsx
│   │   └── KillModal.jsx
│   ├── context/
│   │   └── AppContext.jsx       ← Global state + all actions
│   ├── pages/
│   │   ├── Dashboard.jsx / .css
│   │   ├── Pipeline.jsx / .css
│   │   ├── BusinessDetail.jsx / .css
│   │   ├── CalendarPage.jsx / .css
│   │   └── Reviews.jsx / .css
│   ├── utils/
│   │   ├── helpers.js
│   │   └── uuid.js
│   ├── App.jsx / .css
│   ├── index.css               ← Design system / CSS variables
│   └── main.jsx
├── .github/workflows/build.yml
├── capacitor.config.json
├── index.html
├── package.json
└── vite.config.js
```

---

## Features (MVP)

- **Dashboard** — all ventures at a glance: stage, goal %, key metric
- **Pipeline** — kanban board across 6 stages (Idea → Scale/Exit), kill ideas
- **Business detail** — monthly goals, tasks (with priority + status), notes, key metric
- **Calendar** — monthly view with events linked to businesses
- **Weekly review** — per-business check-in: what moved, what's stuck
- **Monthly review** — goal audit, push/pause/pivot/kill decision per business

---

## Data

All data is stored in `localStorage` on the device. No backend, no account required.  
To reset: open browser DevTools → Application → Local Storage → clear `bbos-data`.

---

## Roadmap (post-MVP)

- Cloud sync + user accounts (Supabase)
- Push notifications (Capacitor Local Notifications)
- AI-powered weekly summaries
- Team / collaborator mode
- CSV export
- iOS build (Capacitor)

---

## GitHub workflow

```
main branch  →  auto builds via GitHub Actions
                outputs dist/ artifact
                ready to sync into Capacitor
```

---

## License

MIT — build on it, ship it, scale it.
