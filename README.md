# Cognify

Cognify is a full-stack AI study platform that turns PDF documents into summaries, flashcards, quizzes, explanations, and document-aware chat.

**Live application:** https://cognify-six-snowy.vercel.app

## Features

- PDF document upload and text extraction
- AI-generated document summaries
- AI-generated flashcards with difficulty levels
- AI-generated multiple-choice quizzes
- Context-aware chat for each document
- Concept explanations grounded in document content
- Persistent chat history
- Study progress tracking
- User registration, login, profile management, and email verification
- JWT-based protected API routes
- Responsive React interface

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- Lucide React
- React Hot Toast / React Toastify
- React Markdown

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- JWT authentication
- bcrypt password hashing
- Multer for PDF uploads
- Nodemailer for email verification
- Google Gemini API
- pdf-parse for text extraction

## Project Structure

```text
cognify/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── utils/
└── backend/
    ├── config/
    ├── controllers/
    ├── emailVerify/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── uploads/
    └── utils/
```

## How It Works

1. A user registers and verifies their email address.
2. The user uploads a PDF document.
3. The backend saves the file, extracts its text, and divides it into chunks.
4. Google Gemini generates summaries, flashcards, quizzes, explanations, or answers.
5. Cognify uses relevant document chunks as context for chat and concept explanations.
6. Documents, flashcards, quizzes, progress, and chat history are stored in MongoDB.

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB database (local or MongoDB Atlas)
- Google Gemini API key
- Gmail account or other supported SMTP credentials for verification emails

## Local Development

### 1. Clone the repository

```bash
git clone https://github.com/Rinulstha/cognify.git
cd cognify
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=8000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
GEMINI_API_KEY=your_gemini_api_key
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_email_app_password
CORS_ORIGINS=http://localhost:5173
MAX_FILE_SIZE=10485760
```

Start the backend:

```bash
npm run dev
```

The API will run at `http://localhost:8000`.

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:5173` by default.

For local development, `frontend/.env.development` contains:

```env
VITE_API_URL=http://localhost:8000
```

## Available Scripts

### Frontend

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

### Backend

```bash
npm start        # Start the server
npm run dev      # Start the server with Nodemon
```

## API Overview

| Area | Base route | Description |
|---|---|---|
| Authentication | `/api/auth` | Registration, login, profile, password, and email verification |
| Documents | `/api/documents` | PDF upload, retrieval, and deletion |
| AI | `/api/ai` | Summaries, flashcards, quizzes, chat, explanations, and chat history |
| Flashcards | `/api/flashcards` | Flashcard retrieval and management |
| Quizzes | `/api/quizzes` | Quiz retrieval and submission |
| Progress | `/api/progress` | Learning progress and activity data |

Most document and AI routes require a Bearer JWT in the `Authorization` header.

## Environment Variables

| Variable | Required | Purpose |
|---|---:|---|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Signs authentication and verification tokens |
| `JWT_EXPIRE` | No | JWT expiration duration; defaults to `1h` or `7d` in some flows |
| `GEMINI_API_KEY` | Yes | Enables Gemini AI features |
| `MAIL_USER` | Yes for verification email | Gmail address used by Nodemailer |
| `MAIL_PASS` | Yes for verification email | Gmail app password |
| `PORT` | No | Backend port; defaults to `8000` |
| `NODE_ENV` | No | Runtime environment |
| `CORS_ORIGINS` | No | Additional comma-separated frontend origins |
| `MAX_FILE_SIZE` | No | Maximum PDF upload size in bytes; defaults to `10 MB` |
| `VITE_API_URL` | Yes | Frontend API base URL |

## Deployment

The frontend is suitable for Vercel, while the backend can be deployed to Render or another Node.js host.

For deployment:

1. Set all required backend variables in the host environment.
2. Set `CORS_ORIGINS` to the public frontend URL.
3. Set `VITE_API_URL` to the public backend URL.
4. Deploy the backend and frontend as separate services.
5. Update email verification links to use the public frontend URL.

## Security Notes

- Never commit real API keys, database credentials, SMTP passwords, or JWT secrets.
- Use a Gmail app password instead of your normal account password.
- Use strong, environment-specific JWT secrets.
- Add rate limiting and stricter upload/content validation before production use.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Make your changes and test both frontend and backend.
4. Commit and push your branch.
5. Open a pull request.

## License

No license is currently specified. Please contact the repository owner before using this project commercially or redistributing it.

## Author

Created by [Rinul Shrestha](https://github.com/Rinulstha).
