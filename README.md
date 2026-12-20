# Social Post App

A full-stack social media application where users can create an account, log in, view posts, like posts, and add comments.

## Features

- User Registration (Signup)
- User Login and Authentication
- Password Hashing using bcrypt
- JWT-based Authentication
- View Social Media Posts
- Like Posts
- Add Comments
- Responsive Frontend Interface

## Tech Stack

**Frontend**
- React.js
- HTML
- CSS
- JavaScript
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
Social-Post-App/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routers/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── index.html
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Future Improvements

- Create New Posts
- Upload Images
- User Profile
- Follow and Unfollow Users
- Real-time Notifications

## Author

Rahul Satpute

B.Tech Electronics and Communication Engineering Student

