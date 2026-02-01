# FitQuest Dependencies

## Python Packages (Backend)

| Package | Version | What It Does |
|---------|---------|--------------|
| **Django** | 6.0.1 | The main web framework. Handles URL routing, database ORM, sessions, authentication, admin panel, and request/response cycle. |
| **djangorestframework** | 3.14+ | Adds REST API capabilities to Django. Provides serializers, API views, authentication classes, permissions, and browsable API interface. |
| **django-cors-headers** | 4.3+ | Handles Cross-Origin Resource Sharing (CORS). Allows the React frontend (port 3000) to make requests to Django backend (port 8000). |
| **sqlparse** | auto | SQL parsing library. Required by Django for database operations and migrations. |
| **asgiref** | auto | ASGI (Async Server Gateway Interface) utilities. Enables async support in Django. |
| **tzdata** | auto | Timezone database. Provides timezone definitions for Python on Windows. |

### How Python Packages Work Together

```
Django (Core Framework)
    │
    ├── djangorestframework
    │   ├── Serializers      → Convert Python objects ↔ JSON
    │   ├── APIView          → Handle API requests
    │   ├── Authentication   → SessionAuthentication for login
    │   └── Permissions      → IsAuthenticated, AllowAny
    │
    └── django-cors-headers
        └── CorsMiddleware   → Add CORS headers to responses
                             → Allow frontend origin (localhost:3000)
```

---

## JavaScript Packages (Frontend)

### Production Dependencies

| Package | Version | What It Does |
|---------|---------|--------------|
| **react** | 19.x | Core React library. Provides components, hooks (useState, useEffect, useContext), and virtual DOM for building user interfaces. |
| **react-dom** | 19.x | React's DOM renderer. Connects React components to the browser DOM. Provides `createRoot()` for mounting the app. |
| **react-router-dom** | 7.x | Client-side routing for React. Provides `BrowserRouter`, `Routes`, `Route`, `Navigate`, `useNavigate` for page navigation without full page reloads. |
| **axios** | 1.x | HTTP client for making API requests. Supports interceptors (for CSRF tokens), automatic JSON parsing, and credentials handling. |
| **react-scripts** | 5.0.1 | Create React App's build tooling. Bundles webpack, Babel, ESLint, and dev server. Handles `npm start`, `npm build`, `npm test`. |
| **web-vitals** | 2.x | Library for measuring Core Web Vitals (performance metrics like LCP, FID, CLS). |

### Development Dependencies

| Package | Version | What It Does |
|---------|---------|--------------|
| **tailwindcss** | 3.x | Utility-first CSS framework. Provides classes like `bg-blue-500`, `p-4`, `flex`, `rounded` for styling without writing custom CSS. |
| **postcss** | 8.x | CSS transformer tool. Processes CSS with plugins. Required by Tailwind to generate utility classes. |
| **autoprefixer** | 10.x | PostCSS plugin that adds vendor prefixes (`-webkit-`, `-moz-`) to CSS for browser compatibility. |

### Testing Dependencies (included with CRA)

| Package | What It Does |
|---------|--------------|
| **@testing-library/react** | Testing utilities for React components. Provides `render`, `screen`, `fireEvent`. |
| **@testing-library/jest-dom** | Custom Jest matchers for DOM testing like `toBeInTheDocument()`. |
| **@testing-library/user-event** | Simulates user interactions (clicks, typing) for tests. |

### How JavaScript Packages Work Together

```
react-scripts (Build System)
    │
    ├── Bundles all code with Webpack
    ├── Transpiles JSX with Babel
    └── Runs dev server with hot reload

react + react-dom
    │
    ├── App.js (Root Component)
    │   │
    │   ├── react-router-dom
    │   │   ├── BrowserRouter  → Enables client-side routing
    │   │   ├── Routes/Route   → Define URL → Component mapping
    │   │   ├── Navigate       → Redirect component
    │   │   └── useNavigate    → Programmatic navigation hook
    │   │
    │   └── AuthContext (React Context API)
    │       │
    │       └── axios
    │           ├── Create instance with baseURL
    │           ├── Set withCredentials for cookies
    │           └── Interceptors add CSRF token

tailwindcss + postcss + autoprefixer
    │
    ├── Process src/index.css
    ├── Scan src/**/*.jsx for class names
    └── Generate optimized CSS bundle
```

---

## Package Usage in Code

### Django REST Framework Usage

```python
# views.py
from rest_framework.views import APIView          # Base class for API views
from rest_framework.response import Response      # JSON response wrapper
from rest_framework.permissions import AllowAny   # Permission classes
from rest_framework import status                 # HTTP status codes

# serializers.py
from rest_framework import serializers            # Data serialization
```

### django-cors-headers Usage

```python
# settings.py
INSTALLED_APPS = ['corsheaders']                  # Register app
MIDDLEWARE = ['corsheaders.middleware.CorsMiddleware']  # Add middleware
CORS_ALLOWED_ORIGINS = ['http://localhost:3000']  # Allow React origin
CORS_ALLOW_CREDENTIALS = True                     # Allow cookies
```

### React Router DOM Usage

```jsx
// App.js
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';  // In components

<BrowserRouter>
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
</BrowserRouter>
```

### Axios Usage

```javascript
// api.js
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,  // Send cookies with requests
});

// Add CSRF token to all requests
api.interceptors.request.use((config) => {
  config.headers['X-CSRFToken'] = getCookie('csrftoken');
  return config;
});
```

### Tailwind CSS Usage

```jsx
// In any component
<div className="min-h-screen bg-gray-100">           // Full height, gray bg
  <button className="bg-blue-500 hover:bg-blue-600   // Blue button
                     text-white font-bold            // White bold text
                     py-2 px-4 rounded">             // Padding, rounded
    Click me
  </button>
</div>
```

---

## Installation Commands

### Backend
```bash
pip install django djangorestframework django-cors-headers
```

### Frontend
```bash
npm install react react-dom react-router-dom axios
npm install -D tailwindcss@3 postcss autoprefixer
```
