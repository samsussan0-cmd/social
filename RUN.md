# 🚀 FINAL RUN INSTRUCTIONS

This file contains exact commands to get the application running immediately.

---

## Step 1: Database Setup (PostgreSQL)

Open PostgreSQL Command Line and run:

```sql
CREATE DATABASE socialdb;
```

That's it for database setup!

---

## Step 2: Backend Setup & Run

Open Command Prompt/PowerShell and run these commands in order:

```bash
cd backend

python -m venv .venv

.venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

You should see:
```
Starting development server at http://127.0.0.1:8000/
```

**Leave this terminal running!**

---

## Step 3: Frontend Setup & Run

Open a **NEW** Command Prompt/PowerShell window and run:

```bash
cd social

npm install

npm run dev
```

You should see:
```
VITE v7.x.x ready in xxx ms
Local: http://localhost:5173/
```

**Leave this terminal running!**

---

## Step 4: Open Application

Open your browser and go to:

```
http://localhost:5173
```

---

## 🎯 Using the Application

### 1. Sign Up
- Click "Sign Up"
- Fill in all fields:
  - Full Name
  - Email
  - Password (min 6 chars)
  - Date of Birth
  - Profile Picture (optional)
- Click "Sign Up"

### 2. Login
- Click "Login"
- Enter your email and password
- Click "Login"

### 3. Profile Page
- View your profile on the left
- Click "Edit Profile" to change info
- Create posts in the center/right
- See your posts below

### 4. Create Posts
- Type in the text area
- Optionally upload an image
- Click "Post"

### 5. Like/Dislike
- Click 👍 to like
- Click 👎 to dislike
- Counts update instantly

### 6. Delete Posts
- Click "Delete" on your posts

### 7. Logout
- Click "Logout" in top-right

---

## ⚡ Quick Reference

### If port 8000 is busy:
```bash
python manage.py runserver 8001
```

### If port 5173 is busy:
Vite will automatically use the next available port

### If you need to reset:
```bash
# Backend terminal
python manage.py migrate --noinput
```

### Database issues:
Make sure PostgreSQL is running and database exists:
```sql
-- In PostgreSQL
\l
-- Look for "socialdb" in the list
```

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Database does not exist" | Create it: `CREATE DATABASE socialdb;` |
| "Connection refused" | Start PostgreSQL |
| "Port already in use" | Use different port or kill process |
| "Module not found" | Run `pip install -r requirements.txt` |
| "npm modules error" | Delete node_modules, run `npm install` |
| "API not responding" | Check backend is running on 8000 |
| "Can't login" | Check email/password, verify backend running |

---

## 📊 URLs Reference

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000/api/ |
| Django Admin | http://localhost:8000/admin/ |

---

## ✅ Pre-Demo Checklist

```
Before presenting:
☐ PostgreSQL running
☐ Database created (socialdb)
☐ Backend running (python manage.py runserver)
☐ Frontend running (npm run dev)
☐ Browser showing http://localhost:5173
☐ No errors in console
☐ Network connection available during setup only
```

---

## 🎬 Demo Sequence

1. Show signup page
2. Create new account
3. Show login page
4. Login with account
5. Show profile page with empty posts
6. Create first post
7. Upload image to post
8. Show post created
9. Create another post
10. Like first post
11. Dislike second post
12. Show like/dislike counts update
13. Delete a post
14. Edit profile information
15. Upload/change profile picture
16. Show responsive design (resize window)
17. Logout
18. Show login page again

---

## 💡 Tips

- Use different browsers to simulate multiple users
- Test on mobile (use browser dev tools)
- Try uploading different image sizes
- Test error handling by entering invalid data
- Show the real-time nature of like/dislike
- Point out no page reloads (pure AJAX)

---

## 🎉 That's it!

Your Social Network application is now running!

All features are working:
✅ Authentication
✅ Profiles
✅ Posts
✅ Like/Dislike
✅ Real-time updates
✅ Responsive design

**Enjoy your demo! 🚀**

---

For detailed documentation, see:
- README.md
- QUICKSTART.md
- SETUP.md
- BUILD_SUMMARY.md
