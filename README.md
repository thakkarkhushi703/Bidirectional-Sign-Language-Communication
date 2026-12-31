# BSLC — Bidirectional Sign Language Communication

BSLC is a real-time, two-way communication system between Indian Sign Language (ISL) users and people who do not understand sign language. It converts signs into text or speech, and typed or spoken language into signs shown by a 3D avatar, in English, Hindi, and Gujarati.

This is a **capstone project in its early stage**. The admin web app has been started.

## Tech Stack

| Layer | Technology |
|---|---|
| Admin web app | React, TypeScript |
| User web app | React, TypeScript |
| Mobile app | Flutter, Dart |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Auth | JWT |
| Machine learning | Python, MediaPipe, TensorFlow |
| Speech and translation | Google Cloud Speech-to-Text, Text-to-Speech, Translation |
| Deployment | Render (backend and database), Vercel (web) |

See [`docs/04-TOOLS-AND-TECHNOLOGY.md`](docs/04-TOOLS-AND-TECHNOLOGY.md) for the full stack justification.

## Repository Structure

```
Bidirectional-Sign-Language-Communication/
├── README.md
├── DOCUMENTATION.md
├── docs/
│   ├── 01-INTRODUCTION.md
│   ├── 02-PROJECT-DEFINITION.md
│   ├── 03-PROJECT-PROFILE.md
│   ├── 04-TOOLS-AND-TECHNOLOGY.md
│   ├── 05-FEASIBILITY-STUDY.md
│   ├── 06-MODULES-OF-THE-SYSTEM.md
│   ├── 07-FEATURES-OF-THE-SYSTEM.md
│   ├── 08-USERS-OF-THE-SYSTEM.md
│   ├── 09-ARCHITECTURE-DIAGRAM.md
│   ├── 10-UML-DIAGRAMS.md
│   ├── 11-DATABASE-DESIGN.md
│   ├── 12-GUI-DESIGN.md
│   ├── 13-MIS-REPORTS-DESIGN.md
│   ├── 14-CONCLUSION-AND-FUTURE-SCOPE.md
│   ├── diagrams/
│   └── wireFrames/
├── backend/
├── ml/
├── frontend/
│   └── web/
│       └── bslc-admin/
│           ├── public/
│           ├── src/
│           ├── .env.example
│           └── package.json
└── ppt/
```

## Getting Started

The backend needs Python 3.11, and the admin web app needs Node.js 18 or later.

```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

```bash
# Admin web app
cd frontend/web/bslc-admin
npm install
npm run dev
```

Without a backend, any email and password will log you in and sample data is shown.

## Documentation Index

| Section | Document | Covers |
|---|---|---|
| 1 | [Introduction](docs/01-INTRODUCTION.md) | Background, purpose, overview |
| 2 | [Project Definition](docs/02-PROJECT-DEFINITION.md) | Problem statement, objectives, scope |
| 3 | [Project Profile](docs/03-PROJECT-PROFILE.md) | Key project facts |
| 4 | [Tools and Technology](docs/04-TOOLS-AND-TECHNOLOGY.md) | Stack, tools, deployment |
| 5 | [Feasibility Study](docs/05-FEASIBILITY-STUDY.md) | Feasibility of the project |
| 6 | [Modules of the System](docs/06-MODULES-OF-THE-SYSTEM.md) | Modules, API endpoints, ML module |
| 7 | [Features of the System](docs/07-FEATURES-OF-THE-SYSTEM.md) | System features |
| 8 | [Users of the System](docs/08-USERS-OF-THE-SYSTEM.md) | Roles and permissions |
| 9 | [Architecture Diagram](docs/09-ARCHITECTURE-DIAGRAM.md) | Architecture, ML pipeline, design decisions |
| 10 | [UML Diagrams](docs/10-UML-DIAGRAMS.md) | Class, use case, activity |
| 11 | [Database Design](docs/11-DATABASE-DESIGN.md) | Database tables |
| 12 | [GUI Design](docs/12-GUI-DESIGN.md) | Mock screens |
| 13 | [MIS Reports Design](docs/13-MIS-REPORTS-DESIGN.md) | Management report designs |
| 14 | [Conclusion and Future Scope](docs/14-CONCLUSION-AND-FUTURE-SCOPE.md) | Summary, testing, limitations, future scope |

