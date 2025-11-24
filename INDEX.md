# Social Network Application - Complete Documentation

A full-stack social media platform built with Django, React, PostgreSQL, and Tailwind CSS. Run entirely locally with no external CDN dependencies.

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Directory Structure](#directory-structure)
5. [Setup Instructions](#setup-instructions)
6. [Running the App](#running-the-app)
7. [API Documentation](#api-documentation)
8. [Database Schema](#database-schema)
9. [Troubleshooting](#troubleshooting)
10. [Technologies](#technologies)

## 🚀 Quick Start

**For Windows users:** Double-click `setup-backend.bat` and `setup-frontend.bat`, then `run-backend.bat` and `run-frontend.bat`.

**For detailed setup:** See `QUICKSTART.md` or `SETUP.md`

## ✨ Features

### User Management
- 👤 Sign up with profile picture
- 🔐 Secure login with JWT authentication
- ✏️ Edit profile (name, DOB, picture)
- 🚪 Logout functionality

### Posts
- ✍️ Create posts with optional images
- 🖼️ Image upload and preview
- 🗑️ Delete own posts
- 📅 Automatic timestamps

### Interactions
- 👍 Like posts (toggle)
- 👎 Dislike posts (toggle)
- ⚡ Real-time AJAX updates (no page reload)
- 📊 Like/dislike counters

### Security & Validation
- 🔒 Password hashing (PBKDF2)
- ✅ Client-side form validation
- ✅ Server-side input validation
- 🔑 JWT token authentication
- 🛡️ CORS protection

### UI/UX
- 📱 Responsive design (mobile/tablet/desktop)
- 🎨 Modern UI with Tailwind CSS
- ♿ Accessible components
- 🌈 Clean, intuitive interface

## 🏗️ Architecture

```
Frontend (React + Vite)
       ↓↑ HTTP/AJAX
API Gateway
       ↓↑
Backend (Django REST)
       ↓↑
Database (PostgreSQL)
```

### Frontend Stack
- **React 19** - UI framework
- **Vite 7** - Build tool
- **Tailwind CSS 4** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation

### Backend Stack
- **Django 5.2** - Web framework
- **Django REST Framework** - API
- **PostgreSQL** - Database
- **JWT Authentication** - Security

## 📁 Directory Structure

```
anand/
├── backend/
│   ├── core/                  # Main application
│   │   ├── models.py         # User, Post, Like, Dislike models
│   │   ├── serializers.py    # DRF serializers
│   │   ├── views.py          # API views
│   │   ├── admin.py          # Django admin config
│   │   └── migrations/       # Database migrations
│   ├── socialnet/            # Django project
│   │   ├── settings.py       # Project settings
│   │   ├── urls.py           # API URL routes
│   │   ├── main_urls.py      # Main URL config
│   │   ├── asgi.py           # ASGI config
│   │   └── wsgi.py           # WSGI config
│   ├── manage.py             # Django CLI
│   ├── requirements.txt      # Python dependencies
│   ├── .env.example          # Example environment
│   ├── .gitignore
│   └── README.md
│
├── social/                   # React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoginForm.jsx        # Login page
│   │   │   ├── SignupForm.jsx       # Registration page
│   │   │   ├── ProfilePage.jsx      # Profile & posts
│   │   │   └── PostItem.jsx         # Post component
│   │   ├── api.js            # Axios configuration
│   │   ├── App.jsx           # Main app with routing
│   │   ├── main.jsx          # Entry point
│   │   ├── App.css           # Global styles
│   │   └── index.css         # Tailwind imports
│   ├── public/               # Static assets
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── README.md
│
├── .env                      # Configuration (not in git)
├── .env.example              # Example config
├── README.md                 # This file
├── QUICKSTART.md             # Quick start guide
├── SETUP.md                  # Detailed setup
├── run-backend.bat           # Start backend (Windows)
├── run-frontend.bat          # Start frontend (Windows)
├── setup-backend.bat         # Setup backend (Windows)
└── setup-frontend.bat        # Setup frontend (Windows)
```

## 🔧 Setup Instructions

### Prerequisites
- PostgreSQL 12+ (running)
- Python 3.8+
- Node.js 16+
- npm (with Node.js)

### Step 1: Database Setup

Create a PostgreSQL database:

```bash
psql -U postgres
CREATE DATABASE socialdb;
\q
```

### Step 2: Backend Setup

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The backend runs on: `http://localhost:8000`

### Step 3: Frontend Setup

```bash
cd social
npm install
npm run dev
```

The frontend runs on: `http://localhost:5173`

### Step 4: Open Application

Visit: `http://localhost:5173`

## ▶️ Running the App

### Start Backend Server

```bash
cd backend
.venv\Scripts\activate  # Windows
source .venv/bin/activate  # macOS/Linux
python manage.py runserver
```

### Start Frontend Server (new terminal)

```bash
cd social
npm run dev
```

### Stop the Servers

Press `Ctrl+C` in each terminal.

## 📡 API Documentation

### Base URL
```
http://localhost:8000/api/
```

### Authentication
JWT tokens required for protected endpoints. Include in header:
```
Authorization: Bearer <access_token>
```

### Endpoints

#### Authentication

**POST /signup/**
- Create new user account
- Multipart form-data
- Returns: User data + access/refresh tokens

```javascript
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "date_of_birth": "1990-01-01",
  "profile_picture": <image_file>  // optional
}
```

**POST /login/**
- Authenticate user
- Returns: Access and refresh tokens

```javascript
{
  "email": "john@example.com",
  "password": "password123"
}
```

**POST /token/refresh/**
- Get new access token using refresh token

```javascript
{
  "refresh": "<refresh_token>"
}
```

#### Profile

**GET /profile/**
- Get current user profile
- Protected: Yes

Response:
```javascript
{
  "id": 1,
  "email": "john@example.com",
  "full_name": "John Doe",
  "date_of_birth": "1990-01-01",
  "profile_picture": "/media/profile_pictures/image.jpg",
  "created_at": "2024-01-15T10:00:00Z"
}
```

**PATCH /profile/**
- Update user profile
- Protected: Yes
- Multipart form-data

```javascript
{
  "full_name": "Jane Doe",
  "date_of_birth": "1990-01-01",
  "profile_picture": <image_file>  // optional
}
```

#### Posts

**GET /posts/**
- List all posts
- Protected: Yes
- Query: `?user_id=1` to get specific user's posts

Response:
```javascript
[
  {
    "id": 1,
    "owner": 1,
    "owner_name": "John Doe",
    "description": "My first post!",
    "image": "/media/post_images/image.jpg",
    "created_at": "2024-01-15T10:00:00Z",
    "likes_count": 5,
    "dislikes_count": 1,
    "user_liked": false,
    "user_disliked": false
  }
]
```

**POST /posts/**
- Create new post
- Protected: Yes
- Multipart form-data

```javascript
{
  "description": "This is my post",
  "image": <image_file>  // optional
}
```

**DELETE /posts/{id}/**
- Delete post (owner only)
- Protected: Yes

**POST /posts/{id}/like/**
- Toggle like on post
- Protected: Yes
- Removes like if already liked

**POST /posts/{id}/dislike/**
- Toggle dislike on post
- Protected: Yes
- Removes dislike if already disliked

## 🗄️ Database Schema

### User Table
```sql
CREATE TABLE core_user (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(254) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  date_of_birth DATE,
  profile_picture VARCHAR(100),
  password VARCHAR(128) NOT NULL,
  created_at TIMESTAMP AUTO_CURRENT_TIMESTAMP,
  updated_at TIMESTAMP AUTO_ON_UPDATE CURRENT_TIMESTAMP,
  ...auth_fields...
);
```

### Post Table
```sql
CREATE TABLE core_post (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  owner_id BIGINT NOT NULL REFERENCES core_user(id),
  description TEXT NOT NULL,
  image VARCHAR(100),
  created_at TIMESTAMP AUTO_CURRENT_TIMESTAMP,
  updated_at TIMESTAMP AUTO_ON_UPDATE CURRENT_TIMESTAMP
);
```

### Like Table
```sql
CREATE TABLE core_like (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  post_id BIGINT NOT NULL REFERENCES core_post(id),
  user_id BIGINT NOT NULL REFERENCES core_user(id),
  created_at TIMESTAMP AUTO_CURRENT_TIMESTAMP,
  UNIQUE(post_id, user_id)
);
```

### Dislike Table
```sql
CREATE TABLE core_dislike (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  post_id BIGINT NOT NULL REFERENCES core_post(id),
  user_id BIGINT NOT NULL REFERENCES core_user(id),
  created_at TIMESTAMP AUTO_CURRENT_TIMESTAMP,
  UNIQUE(post_id, user_id)
);
```

## 🐛 Troubleshooting

### Database Connection Failed
```
Error: connection to server failed
```
**Solution:**
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env`
- Verify database exists: `psql -U postgres -l`

### Port Already in Use
```
Error: Address already in use
```
**Solution:**
- Kill existing process on port
- Use different port: `python manage.py runserver 8001`

### ModuleNotFoundError
```
Error: No module named 'django'
```
**Solution:**
- Activate virtual environment
- Run: `pip install -r requirements.txt`

### CORS Error
```
Error: Access to XMLHttpRequest blocked by CORS
```
**Solution:**
- Check CORS_ALLOWED_ORIGINS in `.env`
- Ensure backend is running

### Image Upload Fails
```
Error: File size too large / Invalid format
```
**Solution:**
- Profile picture: max 5MB, must be image
- Post image: max 10MB, must be image
- Supported: JPEG, PNG, GIF, WebP

### Login Fails After Signup
```
Error: Invalid credentials
```
**Solution:**
- Wait a moment for database to sync
- Refresh the page
- Check email in database

## 💻 Technologies

### Frontend
- React 19.2.0
- Vite 7.2.4
- Tailwind CSS 4.1.17
- Axios 1.6.0
- React Router 7.0.0
- JavaScript ES6+

### Backend
- Django 5.2.8
- Django REST Framework 3.16.1
- djangorestframework-simplejwt 5.5.1
- PostgreSQL 12+
- Python 3.8+

### Tools & Services
- Git/GitHub for version control
- PostgreSQL for database
- Pillow for image processing
- Cloudinary (optional) for image storage

## 🔐 Security

- ✅ Passwords hashed with PBKDF2
- ✅ JWT authentication with expiration
- ✅ CORS headers configured
- ✅ Input validation (client & server)
- ✅ File upload validation
- ✅ SQL injection prevention (Django ORM)
- ✅ XSS protection (Templating)
- ✅ CSRF protection enabled

## 📊 Performance

- Lazy loading of React components
- Optimistic UI updates
- Image compression on upload
- Efficient database queries
- Local caching with localStorage

## 🚀 Deployment

### Build Frontend
```bash
cd social
npm run build
```

### Production Backend
1. Set `DEBUG=False` in `.env`
2. Use production database
3. Use Gunicorn: `gunicorn socialnet.wsgi`
4. Enable HTTPS with SSL certificate
5. Use environment variables for secrets

### Hosting Options
- Backend: Heroku, AWS, DigitalOcean, Azure
- Frontend: Vercel, Netlify, GitHub Pages
- Database: AWS RDS, Azure Database, Heroku Postgres

## 📚 Additional Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 📝 License

This project is provided as-is for educational purposes.

## 👥 Support

For issues:
1. Check console for error messages
2. Review README files in `backend/` and `social/`
3. Check `SETUP.md` or `QUICKSTART.md`
4. Verify all services are running

---

**Happy coding! 🎉**
