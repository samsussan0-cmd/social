## Initial Setup Guide

This guide will help you get the Social Network application running locally.

### Prerequisites

- PostgreSQL 12+ installed and running
- Python 3.8+
- Node.js 16+
- npm or yarn

### Step 1: Database Setup

1. Open PostgreSQL and connect as superuser:
```bash
psql -U postgres
```

2. Create the database and user:
```sql
CREATE DATABASE socialdb;
CREATE USER socialuser WITH PASSWORD 'socialpass123';
ALTER ROLE socialuser SET client_encoding TO 'utf8';
ALTER ROLE socialuser SET default_transaction_isolation TO 'read committed';
ALTER ROLE socialuser SET default_transaction_deferrable TO on;
ALTER ROLE socialuser SET default_transaction_deferrable TO on;
GRANT ALL PRIVILEGES ON DATABASE socialdb TO socialuser;
\q
```

3. Update the `.env` file in the backend directory with your database credentials:
```
DATABASE_URL=postgresql://socialuser:socialpass123@localhost:5432/socialdb
```

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create and activate virtual environment:

**On Windows:**
```bash
python -m venv .venv
.venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python -m venv .venv
source .venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Create a superuser (optional, for Django admin):
```bash
python manage.py createsuperuser
```

6. Start the backend server:
```bash
python manage.py runserver
```

The backend will be available at: **http://localhost:8000**

### Step 3: Frontend Setup

1. In a new terminal, navigate to the frontend directory:
```bash
cd social
```

2. Install npm dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at: **http://localhost:5173**

### Step 4: Access the Application

Open your browser and go to: **http://localhost:5173**

### Testing the Application

1. **Sign Up**: Create a new account
2. **Login**: Use your credentials to login
3. **Profile**: View and edit your profile
4. **Posts**: Create, delete, like, and dislike posts
5. **Logout**: Click logout to end session

### Troubleshooting

#### Backend Issues

- **Database connection error**: Ensure PostgreSQL is running and credentials in `.env` match
- **Port 8000 already in use**: Use `python manage.py runserver 8000` or change port
- **Migration errors**: Run `python manage.py migrate --noinput`

#### Frontend Issues

- **Port 5173 already in use**: Vite will ask to use next available port
- **Module not found**: Run `npm install` again
- **API connection error**: Ensure backend is running on port 8000

#### Database Issues

- **Database doesn't exist**: Run the SQL commands from Step 1
- **Permission denied**: Check user privileges with `GRANT ALL PRIVILEGES`

### Environment Variables

The `.env` file should contain:
```
DATABASE_URL=postgresql://socialuser:socialpass123@localhost:5432/socialdb
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CLOUDINARY_CLOUD_NAME=your-cloudinary-name (optional)
CLOUDINARY_API_KEY=your-api-key (optional)
CLOUDINARY_API_SECRET=your-api-secret (optional)
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=30
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

### Stopping the Application

1. Backend: Press `Ctrl+C` in the terminal running the Django server
2. Frontend: Press `Ctrl+C` in the terminal running Vite

### Production Build

To create a production build of the frontend:
```bash
cd social
npm run build
```

This creates an optimized build in the `dist/` folder.

### Additional Commands

**Backend**
- Create migrations: `python manage.py makemigrations`
- View admin panel: Visit http://localhost:8000/admin
- Run tests: `python manage.py test`

**Frontend**
- Lint code: `npm run lint`
- Preview production build: `npm run preview`
