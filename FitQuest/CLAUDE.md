# FitQuest Project

## Overview
FitQuest is a Django REST Framework backend with a React frontend using session-based authentication and Tailwind CSS.

## Project Structure
```
FitQuest/
├── FitQuest/              # Django settings
│   ├── settings.py        # DRF, CORS, session auth config
│   ├── urls.py            # API routes
│   └── wsgi.py
├── accounts/              # Auth API
│   ├── urls.py            # Auth endpoints
│   ├── views.py           # Login, logout, CSRF, current user views
│   └── serializers.py     # User serialization
├── frontend/              # React app
│   └── src/
│       ├── services/
│       │   ├── api.js           # Axios instance with CSRF handling
│       │   └── authService.js   # Auth API calls
│       ├── context/
│       │   └── AuthContext.jsx  # Auth state management
│       ├── components/
│       │   └── auth/
│       │       └── ProtectedRoute.jsx
│       ├── pages/
│       │   ├── Login.jsx
│       │   └── Dashboard.jsx
│       └── App.js               # Router setup
├── manage.py
├── requirements.txt
└── db.sqlite3
```

## Tech Stack
- **Backend:** Django 6.0, Django REST Framework, django-cors-headers
- **Frontend:** React 19, React Router, Axios, Tailwind CSS
- **Authentication:** Session-based with CSRF protection
- **Database:** SQLite (development)

## API Endpoints
| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/api/auth/csrf/` | GET | Get CSRF token | No |
| `/api/auth/login/` | POST | Login user | No |
| `/api/auth/logout/` | POST | Logout user | Yes |
| `/api/auth/user/` | GET | Get current user | Yes |

## Development Setup

### Backend
```bash
cd FitQuest
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver  # Runs on port 8000
```

### Frontend
```bash
cd FitQuest/frontend
npm install
npm start  # Runs on port 3000, proxies API to 8000
```

## Configuration Notes
- CORS is configured to allow `localhost:3000`
- CSRF trusted origins include `localhost:3000`
- React proxy in `package.json` forwards `/api` requests to Django
- Session authentication is used (cookies, not JWT)

## Authentication Flow
1. Frontend calls `/api/auth/csrf/` to get CSRF token (stored in cookie)
2. User submits login form, frontend POSTs to `/api/auth/login/`
3. Django creates session, returns user data
4. Subsequent requests include session cookie and CSRF token
5. `AuthContext` manages auth state across the React app
6. `ProtectedRoute` redirects unauthenticated users to login
