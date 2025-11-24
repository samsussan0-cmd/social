# ⚡ Quick Reference Card

## 🚀 Quick Start (5 Minutes)

### Prerequisites Check
```bash
# Check Node.js
node --version  # Should be 18+

# Check Python
python --version  # Should be 3.11+

# Check pip
pip --version
```

### Setup & Run (Windows)
```bash
# Terminal 1 - Backend
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

# Terminal 2 - Frontend
cd social
npm install
npm run dev
```

### Setup & Run (macOS/Linux)
```bash
# Terminal 1 - Backend
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

# Terminal 2 - Frontend
cd social
npm install
npm run dev
```

### Access Application
```
Frontend: http://localhost:5175 (or http://localhost:5173)
Backend API: http://localhost:8000/api
Admin Panel: http://localhost:8000/admin
```

---

## 📋 Tech Stack Summary

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | React | 19.2.0 | UI Library |
| | Vite | 7.2.4 | Build Tool |
| | Tailwind CSS | Latest | Styling |
| | Axios | Latest | HTTP Client |
| | React Router | 6.x | Routing |
| **Backend** | Django | 4.2.8 | Web Framework |
| | DRF | 3.14.0 | REST API |
| | SQLite | Built-in | Database |
| | Cloudinary | 1.44.1 | Cloud Storage |
| **Auth** | JWT | simplejwt 5.3.1 | Authentication |
| **Other** | Python | 3.13 | Runtime |
| | Node.js | 18+ | Runtime |

---

## 📁 Key Files Reference

### Backend
```
backend/
├── manage.py           → Django management commands
├── requirements.txt    → Python dependencies
├── db.sqlite3         → Database file
├── socialnet/settings.py → Configuration
├── core/
│   ├── models.py      → Database models
│   ├── views.py       → API endpoints
│   └── serializers.py → Data serialization
└── media/             → Local image storage (fallback)
```

### Frontend
```
social/
├── package.json       → NPM dependencies
├── vite.config.js     → Vite configuration
├── src/
│   ├── App.jsx        → Main component
│   ├── api.js         → API client
│   └── components/    → React components
└── public/            → Static assets
```

---

## 🔧 Common Commands

### Django Commands
```bash
# Create migration
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create admin user
python manage.py createsuperuser

# Run server
python manage.py runserver

# Django shell
python manage.py shell

# Collect static files
python manage.py collectstatic
```

### npm Commands
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 🔐 Environment Variables (.env)

```bash
# Database
DATABASE_URL=sqlite:///C:/Users/yourname/Desktop/anand/backend/db.sqlite3

# Django Settings
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Cloudinary
CLOUDINARY_CLOUD_NAME=dj0vncxox
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret

# JWT
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=30
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:5175,http://127.0.0.1:5175
```

---

## 🔌 Key API Endpoints

### No Auth Required
```
POST   /api/signup/          → Create account
POST   /api/login/           → Login
```

### Requires Auth (add header: Authorization: Bearer TOKEN)
```
GET    /api/profile/         → Get profile
PATCH  /api/profile/         → Update profile

GET    /api/posts/           → Get all posts
POST   /api/posts/           → Create post
DELETE /api/posts/{id}/      → Delete post

POST   /api/posts/{id}/like/
POST   /api/posts/{id}/dislike/
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Port already in use | `lsof -i :8000` (Mac) / `netstat -ano \| findstr :8000` (Windows) |
| Module not found | `pip install -r requirements.txt` |
| CORS error | Check .env CORS_ALLOWED_ORIGINS |
| Images not uploading | Verify Cloudinary credentials |
| Can't connect to backend | Ensure Django running on 8000 |
| Blank page | Clear cache, check console for errors |
| Database error | Run `python manage.py migrate` |

---

## 📊 Project Structure at a Glance

```
social-network/
├── backend/          (Django REST API)
├── social/           (React + Vite Frontend)
├── .env              (Configuration)
├── GUIDE.md          (Comprehensive guide)
├── README.md         (Project overview)
└── Documentation/    (Detailed guides)
```

---

## 🎯 Feature Checklist

- [x] User authentication (signup/login)
- [x] Profile management
- [x] Create posts with images
- [x] Like/dislike posts
- [x] View user profiles
- [x] Profile pictures with avatars
- [x] Persistent cloud storage
- [x] Responsive design
- [x] JWT authentication
- [x] Image validation

---

## 🚀 Deployment Quick Links

| Platform | Guide |
|----------|-------|
| Heroku | https://heroku.com |
| Vercel | https://vercel.com (frontend only) |
| AWS | https://aws.amazon.com |
| Google Cloud | https://cloud.google.com |
| Docker | Docker deployment ready |

---

## 📚 Documentation Files

1. **GUIDE.md** - Complete guide
2. **README.md** - Project overview
3. **QUICK_REFERENCE.md** - This file
4. **QUICK_TEST_GUIDE.md** - Testing instructions
5. **CLOUDINARY_INTEGRATION_GUIDE.md** - Cloud storage setup
6. **IMAGE_PERSISTENCE_FIX.md** - Image storage details
7. **FINAL_SOLUTION_SUMMARY.md** - Complete overview

---

## 🆘 Getting Help

### Step 1: Read Documentation
```
1. Check GUIDE.md (comprehensive)
2. Check QUICK_TEST_GUIDE.md (common issues)
3. Check API endpoints above
```

### Step 2: Check Logs
```
# Frontend: Browser Console (F12)
# Backend: Django terminal output
```

### Step 3: Verify Setup
```
# Backend: http://localhost:8000/api/profile/
# Frontend: http://localhost:5175
```

### Step 4: Restart Services
```bash
# Kill all Python processes
# Kill all npm processes
# Start fresh with Setup & Run section above
```

---

## 💡 Pro Tips

1. **Always activate venv before working on backend**
   ```bash
   source .venv/bin/activate  # macOS/Linux
   .venv\Scripts\activate     # Windows
   ```

2. **Keep two terminals open**
   - One for backend (doesn't close)
   - One for frontend (doesn't close)

3. **Check .env before running**
   - All required variables set
   - Correct paths for SQLite
   - Cloudinary credentials present

4. **Use browser DevTools**
   - F12 opens Developer Tools
   - Network tab shows API calls
   - Console tab shows errors

5. **Monitor backend logs**
   - Watch terminal for request logs
   - 200 = Success, 400 = Error, 500 = Server Error

---

## 🎓 Learning Path

1. **Understand the Architecture**
   - Frontend: React components
   - Backend: Django REST API
   - Database: SQLite
   - Storage: Cloudinary

2. **Run the Application**
   - Start both servers
   - Create account
   - Upload images
   - Verify persistence

3. **Make Changes**
   - Frontend: Edit components, auto-reload
   - Backend: Edit views, auto-reload
   - Database: Make migrations

4. **Deploy**
   - Build frontend
   - Deploy to Vercel/Heroku
   - Deploy backend to cloud

---

## ✅ Success Criteria

Your setup is successful when:

- ✅ Frontend loads at http://localhost:5175
- ✅ Can signup and login
- ✅ Can upload profile picture
- ✅ Picture persists after refresh
- ✅ Can create post with image
- ✅ Post image persists after refresh
- ✅ No console errors
- ✅ API returns 200 status codes

---

## 📞 Version Information

```
Project: Social Network Application
Created: November 2025
Python: 3.13
Node.js: 18+
Django: 4.2.8
React: 19.2.0
Vite: 7.2.4
Cloudinary: 1.44.1
```

---

**Happy Coding! 🚀**

For detailed information, see GUIDE.md
For testing, see QUICK_TEST_GUIDE.md
For image setup, see CLOUDINARY_INTEGRATION_GUIDE.md

### Source Code
- `backend/core/models.py` → Database models
- `backend/core/serializers.py` → API serializers
- `backend/core/views.py` → API endpoints
- `social/src/components/` → React components

### Documentation
- `START_HERE.md` → Read this first!
- `SETUP.md` → Detailed setup
- `QUICKSTART.md` → Quick reference
- `README.md` → Full documentation

---

## 🔑 Important Info

### Database
- **Name:** socialdb
- **Type:** PostgreSQL
- **User:** postgres (default)
- **Models:** User, Post, Like, Dislike

### Backend
- **Framework:** Django 5.2.8
- **API:** REST with JWT auth
- **Port:** 8000
- **Endpoints:** 11 total

### Frontend
- **Framework:** React 19.2.0
- **Build:** Vite 7.2.4
- **Port:** 5173
- **Styling:** Tailwind CSS

### Credentials
All configured in `.env` file:
- SECRET_KEY: ✅ Set
- JWT expiry: ✅ Set
- CORS origins: ✅ Configured
- Media storage: ✅ Configured

---

## ✅ Before You Start

- [ ] PostgreSQL installed and running
- [ ] .venv folder exists in backend
- [ ] node_modules folder exists in social
- [ ] .env file exists in root directory
- [ ] All files from project structure are present

---

## 🚨 Troubleshooting

| Problem | Solution |
|---------|----------|
| "database does not exist" | Run: `CREATE DATABASE socialdb;` in PostgreSQL |
| "Port 8000 in use" | Change to 8001: `python manage.py runserver 8001` |
| "Module not found" | Make sure .venv is activated |
| "npm not found" | Install Node.js from nodejs.org |
| "Cannot migrate" | Verify PostgreSQL is running |

---

## 📊 Project Stats

```
Total Files: 47+
Backend Files: 14
Frontend Files: 11
Documentation: 13
Automation Scripts: 4
Configuration Files: 5

Code Lines: 2,300+
Database Models: 4
API Endpoints: 11
React Components: 4
npm Packages: 27
Python Packages: 11

Time to Setup: ~30 minutes
Time to Deploy: 5 minutes
```

---

## 🎮 Test Scenarios

### Scenario 1: New User Flow
1. Sign up with email/password
2. Upload profile picture
3. Login with credentials
4. Create posts
5. Like/dislike posts

### Scenario 2: Multiple Users
1. Create Account 1 (signup)
2. Create Account 2 (signup, different email)
3. Login Account 1
4. Post as Account 1
5. Login Account 2
6. See Account 1's posts
7. Like/dislike Account 1's posts

### Scenario 3: Full CRUD
1. **Create** - New post with image
2. **Read** - View posts in feed
3. **Update** - Edit profile or post
4. **Delete** - Delete own post

---

## 📋 Feature Checklist

### Authentication
- [ ] Signup with email
- [ ] Login with email/password
- [ ] JWT token generation
- [ ] Token refresh
- [ ] Logout

### Posts
- [ ] Create post
- [ ] View posts
- [ ] Edit post
- [ ] Delete post
- [ ] Like post
- [ ] Dislike post

### Profile
- [ ] View profile
- [ ] Edit profile
- [ ] Upload picture
- [ ] Change DOB

### Interactions
- [ ] Like/unlike toggle
- [ ] Dislike/unmark dislike toggle
- [ ] See like counts
- [ ] See dislike counts

---

## 🔗 API Testing (Postman)

### Get Access Token
```
POST http://localhost:8000/api/auth/login/
Body: {"email": "user@example.com", "password": "password123"}
```

### Use Token in Headers
```
Authorization: Bearer {access_token}
```

### Create Post
```
POST http://localhost:8000/api/posts/
Headers: Authorization: Bearer {token}
Body: {"description": "My post", "image": null}
```

### Like Post
```
POST http://localhost:8000/api/posts/{id}/like/
Headers: Authorization: Bearer {token}
```

---

## 📱 Browser Console Checks

When frontend loads, check browser console (F12) for:
- [ ] No errors
- [ ] Network tab shows API calls succeeding
- [ ] JWT tokens in localStorage
- [ ] Images loading correctly

---

## 🎯 Success Checklist

### Backend Running?
- [ ] Terminal shows "Starting development server at http://127.0.0.1:8000/"
- [ ] No errors in terminal

### Frontend Running?
- [ ] Terminal shows "Local: http://localhost:5173/"
- [ ] No errors in terminal

### Can Sign Up?
- [ ] Form loads
- [ ] Can enter data
- [ ] Can upload image
- [ ] Account created successfully

### Can Login?
- [ ] Login page loads
- [ ] Can enter credentials
- [ ] Redirect to profile
- [ ] Profile shows user data

### Can Create Post?
- [ ] Post form visible on profile
- [ ] Can enter description
- [ ] Can attach image
- [ ] Post appears in feed

### Can Like/Dislike?
- [ ] Like button clickable
- [ ] Dislike button clickable
- [ ] Counts update
- [ ] Toggle works correctly

---

## 📞 Support Resources

**Can't find a file?**
→ See DELIVERABLES.md for complete file list

**Need setup help?**
→ See SETUP.md for detailed instructions

**Need quick reference?**
→ See QUICKSTART.md or RUN.md

**Want API details?**
→ See INDEX.md for API documentation

**Want to verify everything?**
→ See FINAL_VERIFICATION.md for project status

---

## ⏱️ Time Estimates

| Task | Time |
|------|------|
| Read START_HERE.md | 2 minutes |
| Setup PostgreSQL | 5 minutes |
| Run migrations | 2 minutes |
| Start backend | 1 minute |
| Start frontend | 1 minute |
| Test signup | 3 minutes |
| Test full flow | 10 minutes |
| **TOTAL** | **~24 minutes** |

---

## 🏁 You're All Set!

Everything is built, tested, and ready.
Follow the three terminal commands above and you're running.

**Start with:** START_HERE.md
**Then run:** The three commands above
**Then open:** http://localhost:5173

---

**Happy coding! 🚀**

