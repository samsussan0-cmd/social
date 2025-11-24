# 🌟 Social Network Application

A **complete full-stack social network application** with user authentication, profiles, posts, likes/dislikes, and persistent cloud image storage using Cloudinary.

## 📸 Features Overview

### ✨ User Features
- ✅ User registration with email verification
- ✅ Secure login with JWT authentication
- ✅ Profile management (name, DOB, profile picture)
- ✅ Profile pictures with avatar fallbacks
- ✅ View other users' profiles

### 📝 Post Features
- ✅ Create posts with descriptions and images
- ✅ View all posts in chronological order
- ✅ Delete your own posts
- ✅ Post images persist on Cloudinary
- ✅ Image validation (type & size)

### 👍 Social Features
- ✅ Like posts with one-click undo
- ✅ Dislike posts with one-click undo
- ✅ View like/dislike counts
- ✅ See who liked your posts
- ✅ Real-time like/dislike updates

### 🎨 UI/UX Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Beautiful avatar system with initials
- ✅ Relative timestamps ("5m ago", "2h ago")
- ✅ Smooth animations and transitions
- ✅ Color-coded avatars per user
- ✅ Form validation and error messages
- ✅ Loading states and feedback

---

## 🛠️ Complete Tech Stack

### Frontend
```
React 19.2.0           - Modern UI library
Vite 7.2.4            - Lightning-fast build tool
Tailwind CSS          - Utility-first styling
React Router 6.x      - Client-side routing
Axios                 - HTTP client for APIs
```

### Backend
```
Django 4.2.8          - Python web framework
Django REST Framework 3.14.0 - REST API toolkit
Python 3.13           - Programming language
SQLite                - Development database
Cloudinary 1.44.1     - Cloud image storage
JWT Tokens            - Stateless authentication
```

### Database & Storage
```
SQLite                - Lightweight development DB
Cloudinary            - Cloud image hosting & CDN
Environment Variables - Secure configuration
```

### Development Tools
```
Node.js 18+           - JavaScript runtime
npm                   - Package manager
Python virtual env    - Dependency isolation
ESLint               - Code linting
PostCSS              - CSS processing
```

---

## 📋 Quick Start Guide

### Prerequisites
- **Node.js** 18+ (check: `node --version`)
- **Python** 3.11+ (check: `python --version`)
- **pip** (Python package manager)
- **Git** (for cloning repository)
- **Cloudinary Account** (free tier for image storage)

### Installation (5 Minutes)

#### Step 1: Clone Repository
```bash
git clone https://github.com/your-username/social-network.git
cd social-network
```

#### Step 2: Backend Setup
```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Apply database migrations
python manage.py migrate

# Run backend server
python manage.py runserver
# Server starts at: http://127.0.0.1:8000/
```

#### Step 3: Frontend Setup (New Terminal)
```bash
# Navigate to frontend
cd social

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend starts at: http://localhost:5175/
```

#### Step 4: Access Application
```
Frontend:    http://localhost:5175
Backend API: http://localhost:8000/api
Admin Panel: http://localhost:8000/admin
```

---

## 🔐 Environment Configuration

Create `.env` file in project root:

```bash
# Database (SQLite for development)
DATABASE_URL=sqlite:///C:/Users/yourname/Desktop/social-network/backend/db.sqlite3

# Django Settings
SECRET_KEY=your-very-secret-key-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Cloudinary (Sign up at https://cloudinary.com)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# JWT Configuration
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=30
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7

# CORS Configuration
CORS_ALLOWED_ORIGINS=http://localhost:5175,http://127.0.0.1:5175
```

---

## 📚 API Endpoints Reference

### Authentication (No token required)

#### Signup
```
POST /api/signup/
Content-Type: multipart/form-data

Request:
{
  "email": "user@example.com",
  "password": "securepass123",
  "full_name": "John Doe",
  "date_of_birth": "1990-11-25",
  "profile_picture": <file> (optional)
}

Response: 201 Created
{
  "message": "User registered successfully",
  "user": { ... },
  "access": "<jwt_token>",
  "refresh": "<refresh_token>"
}
```

#### Login
```
POST /api/login/
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "securepass123"
}

Response: 200 OK
{
  "message": "Login successful",
  "user": { ... },
  "access": "<jwt_token>",
  "refresh": "<refresh_token>"
}
```

### Profile (Token required)

```
GET /api/profile/
- Get current user's profile

PATCH /api/profile/
- Update profile (name, DOB, picture)
```

### Posts (Token required)

```
GET /api/posts/
- Get all posts

POST /api/posts/
- Create new post

DELETE /api/posts/{id}/
- Delete post by ID

POST /api/posts/{id}/like/
- Like a post

POST /api/posts/{id}/dislike/
- Dislike a post
```

Full API documentation: See **GUIDE.md**

---

## 📂 Project Structure

```
social-network/
│
├── backend/                    # Django REST API
│   ├── socialnet/             # Django settings
│   ├── core/                  # Main app (models, views, serializers)
│   ├── media/                 # Local media storage (fallback)
│   ├── db.sqlite3             # Database file
│   ├── manage.py              # Django management script
│   ├── requirements.txt        # Python dependencies
│   └── README.md              # Backend documentation
│
├── social/                     # React + Vite Frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── App.jsx            # Main app
│   │   ├── api.js             # API configuration
│   │   └── index.css          # Global styles
│   ├── public/                # Static assets
│   ├── package.json           # NPM dependencies
│   ├── vite.config.js         # Vite configuration
│   └── README.md              # Frontend documentation
│
├── .env                        # Environment variables
├── GUIDE.md                   # Complete guide
├── QUICK_REFERENCE.md         # Quick reference
├── README.md                  # This file
└── Documentation/
    ├── CLOUDINARY_INTEGRATION_GUIDE.md
    ├── IMAGE_PERSISTENCE_FIX.md
    ├── UI_IMPROVEMENTS_GUIDE.md
    ├── FINAL_SOLUTION_SUMMARY.md
    └── QUICK_TEST_GUIDE.md
```

---

## 🎯 How to Use

### 1. Create Account
- Go to signup page
- Enter email, password, name, DOB
- Upload profile picture (optional)
- Click "Sign Up"

### 2. Login
- Enter email and password
- Click "Login"
- Redirected to profile page

### 3. Upload Profile Picture
- Click "Edit Profile"
- Select image file
- Click "Save"
- Picture persists after refresh ✅

### 4. Create Post
- Write post description
- Upload image (optional)
- Click "Post"
- Post appears in feed
- Image persists after refresh ✅

### 5. Interact with Posts
- Click 👍 to like
- Click 👎 to dislike
- Click again to undo
- See live count updates

---

## 🚀 Deployment

### Frontend Deployment (Vercel)
```bash
cd social
npm run build
vercel deploy
```

### Backend Deployment (Heroku)
```bash
heroku create your-app-name
git push heroku main
heroku run python manage.py migrate
```

See **GUIDE.md** for detailed deployment instructions for AWS, Google Cloud, Docker, etc.

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **CORS Error** | Check `.env` CORS_ALLOWED_ORIGINS includes frontend URL |
| **Images not uploading** | Verify Cloudinary credentials in `.env` |
| **Can't connect to API** | Ensure backend running on `localhost:8000` |
| **Port already in use** | Run on different port or kill existing process |
| **Database errors** | Run `python manage.py migrate` |
| **Module not found** | Run `pip install -r requirements.txt` |
| **Blank page after login** | Clear browser cache, check console errors |

See **QUICK_TEST_GUIDE.md** for more troubleshooting.

---

## 📖 Documentation

- **GUIDE.md** - Complete technical guide (100+ sections)
- **QUICK_REFERENCE.md** - Quick lookup reference
- **QUICK_TEST_GUIDE.md** - Testing and verification
- **CLOUDINARY_INTEGRATION_GUIDE.md** - Cloud storage setup
- **IMAGE_PERSISTENCE_FIX.md** - Image persistence details
- **FINAL_SOLUTION_SUMMARY.md** - Project summary
- **UI_IMPROVEMENTS_GUIDE.md** - UI/UX improvements

---

## ✨ Key Features Explained

### Image Persistence with Cloudinary
- ✅ Images upload to Cloudinary cloud (not local server)
- ✅ Returns permanent CDN URLs
- ✅ Images persist across server restarts
- ✅ Global CDN for fast delivery
- ✅ Automatic optimization

### JWT Authentication
- ✅ Secure token-based authentication
- ✅ Access tokens (30-min expiry)
- ✅ Refresh tokens (7-day expiry)
- ✅ Tokens stored in browser localStorage
- ✅ Automatic re-authentication on refresh

### Responsive Design
- ✅ Mobile-first approach
- ✅ Works on all screen sizes
- ✅ Touch-friendly on mobile
- ✅ Fast load times
- ✅ Smooth animations

---

## 🔐 Security Features

- ✅ JWT token-based auth (stateless)
- ✅ Secure password hashing (PBKDF2)
- ✅ CORS protection with origin validation
- ✅ Form validation (client & server)
- ✅ File size validation (5MB profile, 10MB post)
- ✅ File type validation (images only)
- ✅ Environment variables for secrets
- ✅ Cloudinary virus scanning

---

## 📊 Performance

- 🚀 Vite dev server (instant reload)
- 🚀 React Fast Refresh (preserves state)
- 🚀 Tailwind CSS (optimized build)
- 🚀 Cloudinary CDN (global delivery)
- 🚀 Django ORM query optimization
- 🚀 Database indexes on key fields

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## ✅ Checklist Before Deployment

- [ ] All environment variables set
- [ ] Database migrations applied
- [ ] Frontend builds successfully (`npm run build`)
- [ ] Backend API tested and working
- [ ] Images uploading to Cloudinary
- [ ] Authentication working correctly
- [ ] CORS properly configured
- [ ] SSL certificate installed (production)
- [ ] Database backups configured
- [ ] Error logging set up

---

## 🎉 You're Ready!

Your social network application is fully functional and ready to use.

### Next Steps:
1. ✅ Run both servers (backend + frontend)
2. ✅ Create account with profile picture
3. ✅ Create posts with images
4. ✅ Test like/dislike functionality
5. ✅ Verify persistence after refresh
6. ✅ Deploy to your platform of choice

---

## 📞 Support

For questions or issues:
1. Check **GUIDE.md** for comprehensive documentation
2. Check **QUICK_TEST_GUIDE.md** for troubleshooting
3. Review API documentation in **GUIDE.md**
4. Check browser console (F12) for error messages
5. Check Django terminal for server errors

---

## 🌟 Project Statistics

- **Lines of Code:** 2000+
- **API Endpoints:** 8+
- **React Components:** 5+
- **Features:** 15+
- **Documentation Pages:** 7
- **Development Time:** Production-ready

---

**Built with ❤️ using Django, React, and Cloudinary**

**Version:** 1.0.0  
**Last Updated:** November 2025  
**Status:** ✅ Production Ready

Start building! 🚀
- `POST /api/signup/` - Register new user (multipart form-data)
- `POST /api/login/` - Login and receive JWT tokens
- `GET /api/profile/` - Get current user profile (protected)
- `PATCH /api/profile/` - Update user profile (protected, multipart form-data)

### Posts
- `GET /api/posts/` - List all posts (protected)
- `POST /api/posts/` - Create new post (protected, multipart form-data)
- `DELETE /api/posts/{id}/` - Delete post (protected, owner only)
- `POST /api/posts/{id}/like/` - Toggle like (protected)
- `POST /api/posts/{id}/dislike/` - Toggle dislike (protected)

## Database Schema

### User Table
- id (PK)
- email (UNIQUE)
- full_name
- date_of_birth
- profile_picture (ImageField)
- password (hashed)
- created_at
- updated_at

### Post Table
- id (PK)
- owner_id (FK → User)
- description
- image (ImageField)
- created_at
- updated_at

### Like Table (Many-to-Many)
- id (PK)
- post_id (FK → Post)
- user_id (FK → User)
- created_at
- UNIQUE(post_id, user_id)

### Dislike Table (Many-to-Many)
- id (PK)
- post_id (FK → Post)
- user_id (FK → User)
- created_at
- UNIQUE(post_id, user_id)

## Setup and Installation

### Prerequisites

Ensure you have the following installed:
- Python 3.8+
- Node.js 16+
- PostgreSQL (running and accessible)
- pip
- npm

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv .venv
```

3. Activate the virtual environment:

**On Windows:**
```bash
.venv\Scripts\activate
```

**On macOS/Linux:**
```bash
source .venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create a .env file in the backend directory (copy from .env.example):
```bash
cp .env.example .env
```

6. Configure the database in .env:
- Create a PostgreSQL database and user
- Update DATABASE_URL with your credentials
- Example: `postgresql://username:password@localhost:5432/socialdb`

7. Run migrations:
```bash
python manage.py migrate
```

8. Create a superuser (optional):
```bash
python manage.py createsuperuser
```

9. Start the backend server:
```bash
python manage.py runserver
```

The backend will be available at: `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd social
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at: `http://localhost:5173`

## Environment Configuration

### Backend (.env)

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/socialdb
SECRET_KEY=your-secret-key-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=30
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

### Frontend Configuration

API base URL is configured in `src/api.js` to `http://localhost:8000/api`

## Running the Application

1. Start PostgreSQL service
2. Activate the backend virtual environment and run: `python manage.py runserver`
3. In another terminal, navigate to `social/` directory and run: `npm run dev`
4. Open browser to: `http://localhost:5173`
5. Sign up or login to access the application

## Testing the Application

### Sign Up Flow
1. Click "Sign Up"
2. Fill in all required fields
3. Upload a profile picture (optional)
4. Click "Sign Up"
5. Redirected to login page

### Login Flow
1. Click "Login"
2. Enter email and password
3. Click "Login"
4. Redirected to profile page

### Profile Management
1. View profile information on the left sidebar
2. Click "Edit Profile"
3. Update name, date of birth, and/or profile picture
4. Click "Save"
5. Changes are updated immediately

### Create Posts
1. Navigate to profile page
2. Fill in the post description
3. Optionally upload an image
4. Click "Post"
5. Post appears at top of the posts list

### Interact with Posts
1. Click the thumbs up (👍) button to like a post
2. Click the thumbs down (👎) button to dislike a post
3. Like/dislike count updates in real-time
4. Toggle buttons change color when activated
5. Can only like or dislike once (toggle to remove)

### Delete Posts
1. Hover over your own post
2. Click "Delete" button
3. Confirm deletion
4. Post is removed immediately

### Logout
1. Click "Logout" button in the navigation bar
2. Redirected to login page
3. Session tokens cleared from localStorage

## File Upload Specifications

### Profile Picture
- Maximum size: 5 MB
- Accepted formats: JPEG, PNG, GIF, WebP
- Stored in: `media/profile_pictures/`

### Post Image
- Maximum size: 10 MB
- Accepted formats: JPEG, PNG, GIF, WebP
- Stored in: `media/post_images/`

## Authentication Flow

1. User signs up or logs in
2. Backend returns JWT access token and refresh token
3. Tokens stored in localStorage
4. API requests include access token in Authorization header
5. Token refresh handled automatically on 401 response
6. Logout clears tokens from localStorage

## Security Considerations

- Passwords hashed using PBKDF2 (Django default)
- JWT tokens with configurable expiration
- CORS headers restrict API access
- Input validation on both client and server
- File upload validation (type and size)
- Protected API endpoints require authentication
- No sensitive data in localStorage except tokens

## Performance Optimizations

- Lazy loading of components
- Optimistic UI updates for likes/dislikes
- Image optimization with responsive sizing
- Local media serving for offline capability
- Efficient database queries with Django ORM

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend won't start
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Verify all dependencies installed: `pip install -r requirements.txt`

### Frontend won't start
- Ensure Node dependencies installed: `npm install`
- Check port 5173 is available
- Try: `npm run dev`

### API calls failing
- Verify backend is running on port 8000
- Check CORS_ALLOWED_ORIGINS in backend settings
- Verify JWT token in localStorage

### Image upload failing
- Check media folder has write permissions
- Verify file size is within limits
- Ensure file is valid image format

### Database errors
- Run migrations: `python manage.py migrate`
- Check database credentials in .env
- Ensure PostgreSQL database exists

## Additional Resources

- Django REST Framework: https://www.django-rest-framework.org/
- React Documentation: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/
- PostgreSQL: https://www.postgresql.org/
- JWT: https://jwt.io/

## License

This project is provided as-is for educational purposes.

## Support

For issues or questions, refer to the individual README files in the `backend/` and `social/` directories.
