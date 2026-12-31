# 4. Tools and Technology

> **Draft:** this stack is proposed from the project requirements. Confirm each entry against the actual code, then delete this note.

## 4.1 Technology Stack and Justification

| Choice | Justification |
|---|---|
| **React + TypeScript (web and admin)** | The signing user, hearing user and admin screens share forms, tables and history views, so one component-based codebase avoids duplication. TypeScript catches data-shape errors before runtime. |
| **Flutter and Dart (mobile)** | Mobile is our main platform, and Flutter builds Android and iOS apps from one codebase with a consistent interface and good performance. |
| **Python + FastAPI (backend)** | The recognition model and NLP code are in Python, so they can be served without a second language. FastAPI supports WebSockets for live conversation. |
| **PostgreSQL** | Users, history and signs are structured, related data that need constraints (see section 11). |
| **MediaPipe (landmark detection)** | Extracts hand, face and body points from an ordinary camera, so no wearables are needed. Running it on the user's device means only landmarks, not video, are sent to the server. |
| **TensorFlow/Keras, LSTM model (sign recognition)** | Signs are movements over time, and an LSTM learns from sequences of landmarks. |
| **Google Cloud Speech-to-Text, Text-to-Speech and Translation** | One provider covers English, Hindi and Gujarati. |
| **Three.js with a rigged glTF avatar** | Renders the 3D signing avatar in the browser, and in the mobile app through a web view. |
| **JWT authentication** | Lets the web and mobile apps share one login method and supports role-based access for users and admins. Passwords are stored only as hashes. |

## 4.2 Development Tools

| Purpose | Tool |
|---|---|
| Code editor | Visual Studio Code |
| Version control and collaboration | Git and GitHub |
| API testing | Postman |
| Automated testing | Pytest (backend), Jest (web), flutter_test (mobile) |
| Model training and experiments | Python, TensorFlow, Jupyter Notebook |
| Diagrams | draw.io, exported as PNG to `docs/diagrams/` |
| Wireframes | Figma, exported as PNG to `docs/screens/` |

## 4.3 Hardware and Software Requirements

**Development machine**

- Laptop or desktop with at least 8 GB of RAM (16 GB recommended for model training)
- Webcam and microphone
- Flutter SDK and Android Studio (a Mac with Xcode is needed for iOS builds)
- Node.js (LTS), Python 3.11, PostgreSQL and Git
- A GPU is optional and speeds up training

**End users**

- A smartphone or computer with a camera (signing) and a microphone (speaking)
- A modern web browser, or the mobile app
- A stable internet connection
- A speaker or earphones for speech output

## 4.4 Deployment Environment

The system is not yet deployed. The planned setup is:

| Component | Platform | Notes |
|---|---|---|
| Web and admin app | Vercel | Deploys from the `main` branch |
| Backend API and model | Render | Needs an instance with enough memory for TensorFlow |
| Database | Render (managed PostgreSQL) | Stores users, history and signs |
| Mobile app | Flutter build | Produces an installable Android APK |

### Environment variables

Backend:

```
DATABASE_URL=
JWT_SECRET=
GOOGLE_APPLICATION_CREDENTIALS=
CLIENT_ORIGIN=
```

Web:

```
VITE_API_BASE_URL=
```

Mobile (passed at build time with `--dart-define`):

```
API_BASE_URL=
```

### Deployment steps

1. Create a PostgreSQL database on Render and copy its connection string to `DATABASE_URL`.
2. Deploy `backend/` as a Render web service. Install with `pip install -r requirements.txt` and start with `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
3. Add the Google Cloud key as a secret file and set `GOOGLE_APPLICATION_CREDENTIALS` to its path. Never commit this key.
4. Create the database tables using the project's migration script.
5. Deploy `frontend/web/` to Vercel with `VITE_API_BASE_URL` set to the backend URL.
6. In `frontend/mobile/`, run `flutter build apk --release --dart-define=API_BASE_URL=<backend URL>` and share the generated APK.

For local setup instructions, see the root [`README.md`](../README.md).
