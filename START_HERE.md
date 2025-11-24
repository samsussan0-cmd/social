# 🚀 IMMEDIATE NEXT STEPS

## ⚠️ BEFORE YOU START ANYTHING

Make sure you have PostgreSQL installed and running on your system.

---

## Step 1: Create Database (PostgreSQL)

Open PostgreSQL command line or pgAdmin and execute:

```sql
CREATE DATABASE socialdb;
```

---

## Step 2: Open Two Terminals

You'll need TWO terminal windows:
- **Terminal 1**: For Django backend
- **Terminal 2**: For React frontend

---

## Step 3: Terminal 1 - Backend Setup

Navigate to the backend folder and activate the virtual environment:

```bash
cd c:\Users\ayush\Desktop\anand\backend
.venv\Scripts\activate
```

Then run migrations to create database tables:

```bash
python manage.py migrate
```

Expected output:
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, core, sessions
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  ...
```

Start Django server:

```bash
python manage.py runserver
```

Expected output:
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

**Keep this terminal running.**

---

## Step 4: Terminal 2 - Frontend Setup

Open a NEW terminal, navigate to the frontend folder:

```bash
cd c:\Users\ayush\Desktop\anand\social
npm run dev
```

Expected output:
```
Local:   http://localhost:5173/
```

**Keep this terminal running.**

---

## Step 5: Open Browser

Open your web browser and go to:

```
http://localhost:5173
```

---

## Step 6: Test Application

### Test Signup
1. Click "Sign Up"
2. Enter: Full Name, Email, Password, Date of Birth
3. Upload a profile picture (optional but recommended)
4. Click "Sign Up"

### Test Login
1. You should automatically redirect to login
2. Enter the email and password you just created
3. Click "Login"

### Test Profile
1. You should see your profile with picture
2. Click "Edit Profile" to change details
3. Create a post with description and optional image
4. Like/dislike your own post or others' posts

### Test Interactions
1. Create multiple posts
2. Like posts (count should update)
3. Dislike posts (like/dislike toggle)
4. Delete your own posts (delete button appears)
5. See other users' posts in feed

---

## 🎯 Success Indicators

### Backend Running ✓
- Django server shows "Starting development server at http://127.0.0.1:8000/"
- No errors in console

### Frontend Running ✓
- React shows "Local: http://localhost:5173/"
- No errors in console
- Website loads in browser

### Database Connected ✓
- Can sign up (data stored)
- Can login with credentials (data retrieved)
- Posts appear in feed (CRUD working)

---

## ⚠️ Common Issues

### "Cannot connect to database"
→ Make sure PostgreSQL is running and database `socialdb` is created

### "Port 8000 already in use"
→ Change to different port: `python manage.py runserver 8001`

### "Port 5173 already in use"
→ Vite will automatically use 5174, 5175, etc.

### "Module not found" errors
→ Make sure virtual environment is activated in Terminal 1

### "npm: command not found"
→ Node.js is not installed. Install from nodejs.org

---

## 📁 Files You Need to Know

**Backend Config:**
- `.env` - Database and secret settings (already configured)

**Frontend Config:**
- `src/api.js` - API connection settings (already configured)

**Documentation:**
- `SETUP.md` - Detailed setup guide
- `QUICKSTART.md` - Quick reference
- `README.md` - Full documentation
- `RUN.md` - Command reference

---

## 🔗 API Endpoints (For Testing with Postman)

### Public Endpoints (No Auth Required)
```
POST   http://localhost:8000/api/auth/signup/
POST   http://localhost:8000/api/auth/login/
POST   http://localhost:8000/api/token/refresh/
```

### Protected Endpoints (Auth Required)
```
GET    http://localhost:8000/api/profile/
PATCH  http://localhost:8000/api/profile/
GET    http://localhost:8000/api/posts/
POST   http://localhost:8000/api/posts/
GET    http://localhost:8000/api/posts/{id}/
PUT    http://localhost:8000/api/posts/{id}/
DELETE http://localhost:8000/api/posts/{id}/
POST   http://localhost:8000/api/posts/{id}/like/
POST   http://localhost:8000/api/posts/{id}/dislike/
```

---

## ✅ Checklist Before Running

- [ ] PostgreSQL installed and running
- [ ] Database `socialdb` created
- [ ] Virtual environment ready (`.venv` folder exists)
- [ ] Frontend dependencies installed (`node_modules` exists)
- [ ] Both `.env` files present and configured
- [ ] Two terminal windows available

---

## 📞 Support

If something goes wrong:
1. Check the terminal output for error messages
2. See `SETUP.md` for detailed troubleshooting
3. See `INDEX.md` for architecture details
4. Verify all files exist (see `DELIVERABLES.md`)

---

**You're all set! Follow the steps above to get the app running. 🎉**

