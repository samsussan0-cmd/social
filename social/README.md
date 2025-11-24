# Social Network Frontend (React + Vite + Tailwind CSS)

## Features

- User authentication (Sign Up, Login)
- User profile management with profile picture upload
- Create, read, and delete posts
- Like/Dislike posts with real-time updates
- Responsive UI with Tailwind CSS
- Client-side form validation
- JWT-based authentication

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4
- Axios for API calls
- React Router for navigation

## Setup Instructions

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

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

The application will be available at: http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── LoginForm.jsx      - Login page
│   ├── SignupForm.jsx     - Registration page
│   ├── ProfilePage.jsx    - User profile and posts
│   └── PostItem.jsx       - Individual post component
├── api.js                 - Axios instance and API configuration
├── App.jsx                - Main app component with routing
├── main.jsx               - Application entry point
├── App.css                - Global styles with Tailwind
└── index.css              - Tailwind CSS import
```

## API Configuration

The frontend communicates with the backend API at `http://localhost:8000/api`. The API client includes:

- Request interceptor for JWT token attachment
- Response interceptor for token refresh handling
- Automatic logout on authentication failure

## Key Features Implementation

### Authentication
- Tokens stored in localStorage
- Automatic token refresh using refresh tokens
- Protected routes for authenticated users

### User Profile
- Edit profile information (name, date of birth)
- Upload profile picture with preview
- Display user information in profile card

### Posts
- Create posts with optional image upload
- Display all user posts with timestamps
- Delete own posts
- Real-time like/dislike toggle

### Form Validation
- Email format validation
- Password strength requirements
- File size and type validation for images
- Required field validation

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Development

For development with HMR:
```bash
npm run dev
```

For linting:
```bash
npm run lint
```

## Notes

- The application runs entirely locally with no CDN dependencies
- All CSS is locally built with Tailwind CSS
- Images are uploaded to the backend's media folder
- No external internet connection required during demo

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
