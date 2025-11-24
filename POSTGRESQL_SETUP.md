# PostgreSQL Setup Guide

## 🗄️ Database Configuration

Your project is now configured to use **PostgreSQL** instead of SQLite for production-ready database management.

### Database URL
```
postgresql://username:password@localhost:5432/socialdb
```

---

## 📋 Prerequisites

### Windows
1. **Download PostgreSQL** from https://www.postgresql.org/download/windows/
2. **Install PostgreSQL**:
   - Choose version 12 or higher
   - Remember the superuser password (default: `postgres`)
   - Default port: `5432`
3. **Verify Installation**:
   ```powershell
   psql --version
   ```

### macOS
```bash
# Using Homebrew
brew install postgresql@15
brew services start postgresql@15
```

### Linux (Ubuntu/Debian)
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

---

## 🚀 Creating the Database

### Step 1: Connect to PostgreSQL
```powershell
# Windows
psql -U postgres
```

```bash
# macOS/Linux
psql -U postgres
```

### Step 2: Create Database
```sql
CREATE DATABASE socialdb;
```

### Step 3: Create User (Optional but Recommended)
```sql
CREATE USER socialuser WITH PASSWORD 'your-secure-password';
ALTER ROLE socialuser SET client_encoding TO 'utf8';
ALTER ROLE socialuser SET default_transaction_isolation TO 'read committed';
ALTER ROLE socialuser SET default_transaction_deferrable TO ON;
ALTER ROLE socialuser SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE socialdb TO socialuser;
```

### Step 4: Exit PostgreSQL
```sql
\q
```

---

## 🔧 Configure Your Project

### Step 1: Update .env File

Open `C:\Users\ayush\Desktop\anand\.env` and update:

```env
# For default postgres user
DATABASE_URL=postgresql://postgres:your-password@localhost:5432/socialdb

# OR for custom user
DATABASE_URL=postgresql://socialuser:your-password@localhost:5432/socialdb
```

Replace:
- `your-password` with your PostgreSQL password
- `socialuser` with your username (if using custom user)
- `socialdb` with your database name

### Step 2: Verify PostgreSQL Packages

Your `backend/requirements.txt` now includes:
```
psycopg2-binary==2.9.11
dj-database-url==2.1.0
```

Install all requirements:
```powershell
cd backend
.venv\Scripts\pip install -r requirements.txt
```

### Step 3: Run Migrations

```powershell
cd C:\Users\ayush\Desktop\anand\backend
.venv\Scripts\python manage.py migrate
```

Expected output:
```
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  Applying core.0001_initial... OK
  ...
```

### Step 4: Create Superuser (Optional)

```powershell
.venv\Scripts\python manage.py createsuperuser
```

Follow the prompts to create an admin account.

### Step 5: Start Backend

```powershell
.venv\Scripts\python manage.py runserver
```

Expected output:
```
Starting development server at http://127.0.0.1:8000/
PostgreSQL connection established
✅ Database: socialdb
✅ Host: localhost
```

---

## ✅ Verification

### Check Database Connection

```powershell
cd backend
.venv\Scripts\python -c "
import os
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'socialnet.settings')
import django
django.setup()
from django.db import connection
print('✅ Connected to:', connection.settings_dict['NAME'])
print('✅ Host:', connection.settings_dict['HOST'])
print('✅ Engine:', connection.settings_dict['ENGINE'])
"
```

### Check Tables Created

In PostgreSQL:
```sql
-- Connect to socialdb
\c socialdb

-- List all tables
\dt
```

Expected tables:
- `auth_user`
- `core_user`
- `core_post`
- `core_userprofile`
- etc.

### Test API

1. **Start Backend**: `python manage.py runserver`
2. **Start Frontend**: `npm run dev` (from social folder)
3. **Test Signup**: Create new account
4. **Check Database**: New user should appear in PostgreSQL

```sql
SELECT * FROM core_user;
```

---

## 🚨 Common Issues & Solutions

### Issue 1: "connection refused" on localhost:5432

**Solution**: 
- Make sure PostgreSQL service is running
- Windows: Check Services (Services.msc) for PostgreSQL
- macOS: `brew services list`
- Linux: `sudo systemctl status postgresql`

### Issue 2: "FATAL: role 'postgres' does not exist"

**Solution**:
- You might need to use your system username
- Or check PostgreSQL authentication method in `pg_hba.conf`

### Issue 3: "FATAL: Ident authentication failed for user 'postgres'"

**Solution**:
- Edit `pg_hba.conf` (usually in PostgreSQL's data directory)
- Change `ident` to `md5` or `trust`
- Restart PostgreSQL

### Issue 4: "Does not exist" error when running migrations

**Solution**:
```sql
-- Delete and recreate database (WARNING: loses all data)
DROP DATABASE socialdb;
CREATE DATABASE socialdb;

-- Then run migrations again
python manage.py migrate
```

### Issue 5: "psycopg2 installation error" on Windows

**Solution**:
- The project uses pre-compiled `psycopg2-binary==2.9.11`
- If installation fails, install Visual C++ Build Tools
- Download from: https://visualstudio.microsoft.com/visual-cpp-build-tools/

---

## 📊 Database Backup & Restore

### Backup Database

```powershell
# Windows
pg_dump -U postgres socialdb > backup.sql

# macOS/Linux
pg_dump -U postgres socialdb > backup.sql
```

### Restore Database

```powershell
# First drop existing database
psql -U postgres -c "DROP DATABASE socialdb;"
psql -U postgres -c "CREATE DATABASE socialdb;"

# Then restore
psql -U postgres socialdb < backup.sql
```

---

## 🔐 Security Best Practices

### For Development
- Use default `postgres` user for testing
- Simple password is fine

### For Production
- Create dedicated user (e.g., `socialuser`)
- Use strong password (20+ characters)
- Restrict host access
- Enable SSL connections
- Use environment variables (in `.env` file)

### Securing .env File

```bash
# Never commit .env to git
echo ".env" >> .gitignore

# Copy from .env.example instead
cp .env.example .env
```

---

## 📈 Performance Optimization

### Enable Query Logging

In Django settings:
```python
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'loggers': {
        'django.db.backends': {
            'handlers': ['console'],
            'level': 'DEBUG',
        },
    },
}
```

### Create Indexes

```sql
-- Connect to socialdb
\c socialdb

-- Create indexes for frequently queried fields
CREATE INDEX idx_user_email ON core_user(email);
CREATE INDEX idx_post_owner ON core_post(owner_id);
CREATE INDEX idx_post_created ON core_post(created_at);
```

---

## 🔄 Migration from SQLite to PostgreSQL

### If You Have Existing Data in SQLite

```powershell
# 1. Export data from SQLite
python manage.py dumpdata > data.json

# 2. Switch to PostgreSQL in .env
DATABASE_URL=postgresql://postgres:password@localhost:5432/socialdb

# 3. Run migrations
python manage.py migrate

# 4. Import data
python manage.py loaddata data.json
```

**Note**: This works best if both databases have the same schema.

---

## 📚 Useful PostgreSQL Commands

```sql
-- List databases
\l

-- Connect to database
\c socialdb

-- List tables
\dt

-- Describe table
\d core_user

-- Count records
SELECT COUNT(*) FROM core_user;

-- Show queries
\timing on

-- Exit
\q
```

---

## 🎯 Next Steps

1. ✅ Install PostgreSQL
2. ✅ Create `socialdb` database
3. ✅ Update `.env` file
4. ✅ Run `python manage.py migrate`
5. ✅ Start backend and verify connection
6. ✅ Test by creating user accounts
7. ✅ Monitor database with `psql`

---

## 📞 Support

For issues with PostgreSQL setup:
1. Check PostgreSQL service status
2. Verify connection with `psql`
3. Check `.env` file syntax
4. Review PostgreSQL logs in its data directory
5. Check Django logs for detailed errors

**PostgreSQL Official Docs**: https://www.postgresql.org/docs/

---

**Last Updated**: November 25, 2025  
**Status**: ✅ Complete

