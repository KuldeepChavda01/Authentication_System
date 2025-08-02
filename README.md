# Authentication System

A simple user authentication system built with the MERN stack (MongoDB, Express, React, Node.js).
It allows users to register, log in, and access protected routes using JWT for authentication.
The styling is kept as simple as possible so you can easily adjust it according to your needs.
The main purpose of this project is to demonstrate core full-stack skills, including API design, user authentication, and state management using React Context.

## Features

- User registration with hashed passwords (bcrypt)
- User login with JWT authentication
- Protected API routes using JWT verification middleware
- Conditional rendering of components based on login status

## Tech Stack

- **Frontend**: React (CRA), React Router, Fetch API (frontend requests)
- **Backend**: Node.js, Express.js,
- **Database**: MongoDB, Mongoose (ODM)
- **Authentication**: JSON Web Tokens (JWT), bcryptjs

## Routes

| Description                               | Method | Route             |
| ----------------------------------------- | ------ | ----------------- |
| Register a new user                       | POST   | /api/auth/signup  |
| Authenticate user (login)                 | POST   | /api/auth/login   |
| Get logged-in user details (JWT required) | GET    | /api/auth/getuser |

## Folder Structure

```
Authentication
|
|--- backend
|    |-- middleware/
|    |-- models/
|    |-- routes/
|    |-- .env.example
|    |-- db.js
|    |-- index.js
|    |-- package-lock.json
|    |-- package.json
|
|--- frontend
|    |-- public/
|    |-- src/
|        |-- components/
|        |-- context/
|    |-- package-lock.json
|    |-- package.json
|
|--- .gitignore
|
|--- README.md
```

## Installation & Setup

1. **Clone or extract the project**

   > Make sure `node_modules/` and `.env` are **not included** in the shared zip.

2. **Install frontend dependencies**

   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   ```

4. **Create an environment config file**

   In `backend`, rename `.env.example` to `.env` and fill in:

   ```env
   PORT=5000
   MONGO_URI=your_mongo_connection_string
   JWT_SECRET=your_jwt_secret
   ```

## Running the App

1. **Start the backend server**

   ```bash
   cd backend
   nodemon index.js
   ```

2. **Start the fronend**

   ```bash
    cd frontend
    npm run start
   ```

- Frontend: `http://localhost:3000`
- Backend/API: `http://localhost:5000`

## API Testing

- You can use **Thunder Client** (VS Code extension) or **Postman** to test the API endpoints manually
