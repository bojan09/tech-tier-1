# TechSupport L1 — 60-Day Learning Plan

A structured, agent-guided curriculum for becoming a Level 1 Technical Support Specialist.

## 🚀 Deploy to Vercel

1. Unzip this package
2. Create a new project on [vercel.com](https://vercel.com)
3. Import the folder (drag & drop or GitHub)
4. Deploy — no build step needed (pure HTML/CSS/JS)

## 📁 Structure

```
/
├── index.html              ← Main dashboard
├── vercel.json             ← Vercel routing config
├── assets/
│   ├── css/global.css      ← All shared styles
│   └── js/atlas.js         ← Progress tracking + agents
├── phase-1/
│   ├── 1.1-lab-setup/
│   │   ├── index.html      ← Lesson
│   │   └── exercises.html  ← Exercises + exam
│   └── 1.2-networking/
│       ├── index.html
│       └── exercises.html
├── phase-2/ … phase-7/     ← Placeholders (coming soon pages)
└── README.md
```

## 🤖 Agent System

| Agent | Role |
|---|---|
| ATLAS | Orchestrator — coordinates all agents |
| NOVA | UI Design |
| ECHO | UX & progress tracking |
| SWIFT | Performance & script optimization |
| SENTINEL | Bug detection & error guards |
| VERIDICT | Technical accuracy verification |

## 📅 60-Day Curriculum

| Phase | Topic | Days |
|---|---|---|
| 1.1 | Lab Setup & Tooling | 1–2 |
| 1.2 | Networking Fundamentals | 3–6 |
| 2.x | Active Directory | 7–20 |
| 3.x | DHCP | 21–28 |
| 4.x | DNS | 29–38 |
| 5.x | Scripting (PS + Python) | 39–50 |
| 6.0 | Support Skills & ITSM | 51–55 |
| 7.0 | Capstone Scenarios | 56–60 |

## 💾 Progress Tracking

All progress is saved to `localStorage` — no backend needed.
Works offline after first load.
