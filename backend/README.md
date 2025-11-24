# Social Network Backend (Django REST API)

## Features

- User authentication with JWT
- PostgreSQL database
- User profiles with profile pictures
- Posts with image upload
- Like/Dislike functionality
- RESTful API endpoints
- CORS enabled for React frontend

## Setup Instructions

### Prerequisites

- Python 3.8+
- PostgreSQL
- pip

### Installation

1. Create a virtual environment:
```bash
python -m venv .venv
```

2. Activate the virtual environment:

On Windows:
```bash
.venv\Scripts\activate
```

On macOS/Linux:
```bash
source .venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a .env file (copy from .env.example):
```bash
cp .env.example .env
```

5. Configure your DATABASE_URL in .env:
- Create a PostgreSQL database
- Update the DATABASE_URL with your credentials

6. Run migrations:
```bash
python manage.py migrate
```

7. Create a superuser (optional):
```bash
python manage.py createsuperuser
```

8. Start the development server:
```bash
python manage.py runserver
```

The API will be available at: http://localhost:8000/api/

## API Endpoints

### Authentication
- POST `/api/signup/` - Register a new user
- POST `/api/login/` - Login and get JWT tokens
- GET `/api/profile/` - Get current user profile
- PATCH `/api/profile/` - Update user profile

### Posts
- GET `/api/posts/` - List all posts
- POST `/api/posts/` - Create a new post
- DELETE `/api/posts/{id}/` - Delete a post
- POST `/api/posts/{id}/like/` - Toggle like on a post
- POST `/api/posts/{id}/dislike/` - Toggle dislike on a post

## Database Schema

### User
- id (Primary Key)
- email (Unique)
- full_name
- date_of_birth
- profile_picture (Image file)
- created_at
- updated_at

### Post
- id (Primary Key)
- owner (Foreign Key to User)
- description
- image (Image file)
- created_at
- updated_at

### Like
- id (Primary Key)
- post (Foreign Key to Post)
- user (Foreign Key to User)
- created_at
- unique_together: (post, user)

### Dislike
- id (Primary Key)
- post (Foreign Key to Post)
- user (Foreign Key to User)
- created_at
- unique_together: (post, user)

## Media Handling

Images are stored in the `media/` folder and served locally during development. In production, configure Cloudinary for cloud storage by setting the CLOUDINARY_* environment variables.

## Security Notes

- Passwords are hashed using Django's default PBKDF2 algorithm
- JWT tokens are used for API authentication
- CORS is configured for the React frontend
- Input validation is performed on both client and server side
- File uploads are validated for type and size
