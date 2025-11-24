# Social Network Application - Quick Start Guide

Welcome to the Social Network Application! This guide will help you get started quickly.

## System Requirements

Before you begin, ensure you have:
- **PostgreSQL 12+** - Database server (must be running)
- **Python 3.8+** - For Django backend
- **Node.js 16+** - For React frontend
- **npm** - Package manager (comes with Node.js)

## Quick Setup (5 Minutes)

### 1. Database Configuration

First, create the PostgreSQL database:

**Using PostgreSQL GUI (pgAdmin):**
1. Connect to your PostgreSQL server
2. Right-click on "Databases" → "Create" → "Database"
3. Name: `socialdb`
4. Click "Create"

**Using Command Line:**
```bash
psql -U postgres
CREATE DATABASE socialdb;
\q
```

### 2. Backend Setup

**Option A: Using Batch File (Windows)**
- Double-click `setup-backend.bat` in the project root
- Wait for installation to complete

**Option B: Manual Setup**
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
```

### 3. Frontend Setup

**Option A: Using Batch File (Windows)**
- Double-click `setup-frontend.bat` in the project root
- Wait for installation to complete

**Option B: Manual Setup**
```bash
cd social
npm install
```

## Running the Application

### Start Backend Server

**Option A: Using Batch File**
- Double-click `run-backend.bat`

**Option B: Manual**
```bash
cd backend
.venv\Scripts\activate
python manage.py runserver
```

You should see:
```
Starting development server at http://127.0.0.1:8000/
```

### Start Frontend Server

**In a new terminal/command window:**

**Option A: Using Batch File**
- Double-click `run-frontend.bat`

**Option B: Manual**
```bash
cd social
npm run dev
```

You should see:
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### 3. Open Application

Open your browser and go to: **http://localhost:5173**

## Testing the Application

### 1. Sign Up
- Click "Sign Up"
- Fill in your information:
  - Full Name: Your Name
  - Email: your@email.com
  - Password: At least 6 characters
  - Date of Birth: Your birth date
  - Profile Picture: (Optional) Choose an image
- Click "Sign Up"

### 2. Login
- Enter your email and password
- Click "Login"
- You'll be redirected to your profile page

### 3. Profile Page
- View your profile information
- Click "Edit Profile" to modify name, DOB, or picture
- Click "Save" to save changes

### 4. Create Posts
- Type your message in the text area
- Optionally upload an image
- Click "Post"
- Your post appears at the top of your posts list

### 5. Interact with Posts
- Click 👍 to like a post
- Click 👎 to dislike a post
- Like/dislike counts update instantly
- Delete your own posts with the "Delete" button

### 6. Logout
- Click "Logout" button in the top navigation
- You'll be logged out and redirected to login page

## API Endpoints Reference

All endpoints require authentication (JWT token) except signup/login.

### Authentication
- `POST /api/signup/` - Create new account
- `POST /api/login/` - Get access and refresh tokens
- `POST /api/token/refresh/` - Refresh access token

### Profile
- `GET /api/profile/` - Get current user profile
- `PATCH /api/profile/` - Update profile

### Posts
- `GET /api/posts/` - List posts
- `POST /api/posts/` - Create post
- `DELETE /api/posts/{id}/` - Delete post
- `POST /api/posts/{id}/like/` - Toggle like
- `POST /api/posts/{id}/dislike/` - Toggle dislike

## Troubleshooting

### "Database doesn't exist"
- Solution: Create database named `socialdb` in PostgreSQL

### "Port 8000 already in use"
- Solution: Run `python manage.py runserver 8001` to use different port

### "Port 5173 already in use"
- Solution: Vite will automatically suggest next available port

### "Cannot connect to backend"
- Solution: Check that backend is running on `http://localhost:8000`
- Check .env file DATABASE_URL is correct

### "Images not uploading"
- Solution: Ensure `media/` folder exists in backend directory
- Check file size is less than 5MB for profile, 10MB for posts

### "Login fails after signup"
- Solution: Refresh the page and try logging in again
- Check that backend migrations completed successfully

## File Structure

```
anand/
├── backend/          # Django REST API
│   ├── core/        # Main app with models
│   ├── socialnet/   # Django project config
│   ├── manage.py    # Django management
│   └── requirements.txt
├── social/          # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.jsx      # Main app
│   │   └── api.js       # API client
│   ├── package.json
│   └── vite.config.js
├── .env             # Configuration (database, etc.)
├── run-backend.bat  # Start backend server
└── run-frontend.bat # Start frontend server
```

## Key Features

✅ User authentication with JWT
✅ Profile management with picture upload
✅ Create and delete posts
✅ Like and dislike posts (real-time)
✅ Responsive design with Tailwind CSS
✅ Client and server-side validation
✅ Secure password hashing
✅ CORS enabled for frontend
✅ Local file storage (no CDN)

## Environment Variables

The `.env` file contains:
- `DATABASE_URL` - PostgreSQL connection string
- `SECRET_KEY` - Django secret key
- `DEBUG` - Debug mode (True/False)
- `JWT_ACCESS_TOKEN_EXPIRE_MINUTES` - Token lifetime
- `CORS_ALLOWED_ORIGINS` - Frontend URL

## Performance Tips

1. **Use private browsing** - Prevents cached data from causing issues
2. **Clear localStorage** - Remove old tokens if having login issues
3. **Check file sizes** - Compress images before uploading
4. **Monitor console** - Check browser DevTools for errors

## Security Notes

- Never commit `.env` file with real credentials
- Change `SECRET_KEY` in production
- Set `DEBUG=False` in production
- Use environment variables for sensitive data
- Enable HTTPS in production

## Getting Help

1. Check the `SETUP.md` file for detailed setup instructions
2. Review individual README files in `backend/` and `social/` directories
3. Check the console for error messages
4. Verify all services (PostgreSQL, backend, frontend) are running

## Next Steps

1. ✅ You've successfully set up the application!
2. 🎨 Customize the CSS in `social/src/` folder
3. 📱 Test on different screen sizes
4. 🚀 Deploy to production when ready

## Production Deployment

To prepare for production:
1. Build frontend: `cd social && npm run build`
2. Collect static files: `python manage.py collectstatic`
3. Set `DEBUG=False` in `.env`
4. Configure a proper database
5. Use a production WSGI server (Gunicorn, etc.)
6. Set up HTTPS with a certificate

---

Enjoy your Social Network Application! 🎉
