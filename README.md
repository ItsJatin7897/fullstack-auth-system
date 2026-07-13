# Login Authentication System

A full-stack authentication system built with React, Node.js, Express, MongoDB, Redis, and Docker. The application includes user registration, login, email OTP verification, forgot password functionality, JWT authentication, Redis caching, and Dockerized deployment.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Secure HTTP-Only Cookies
* Forgot Password
* OTP Verification via Email
* Password Reset
* Logout Functionality

### Security

* Helmet Security Headers
* Rate Limiting
* Password Hashing with Bcrypt
* Input Validation using Joi
* CORS Protection
* Cookie-Based Authentication

### Database & Cache

* MongoDB Database
* Redis Cache
* Redis Password Protection
* Persistent Data Volumes

### DevOps

* Docker Support
* Docker Compose Setup
* Mongo Express Dashboard
* Redis Stack UI

---

## Tech Stack

### Frontend

* React 19
* Vite
* Redux Toolkit
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Redis (ioredis)
* JWT
* Nodemailer
* Joi
* Winston Logger

### DevOps

* Docker
* Docker Compose
* Mongo Express
* Redis Stack

---

## Project Structure

```bash
project-root/
│
├── backend/
│   ├── src/
│   ├── Dockerfile
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── package.json
│   └── .env
│
├── docker-compose.yml
├── .env
└── README.md
```

---

## Docker Services

| Service       | Port  |
| ------------- | ----- |
| Frontend      | 4000  |
| Backend API   | 3000  |
| MongoDB       | 27017 |
| Mongo Express | 8081  |
| Redis         | 6379  |
| Redis UI      | 8001  |

---

## Environment Variables

### Root .env

```env
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=password

ME_CONFIG_BASICAUTH_USERNAME=admin
ME_CONFIG_BASICAUTH_PASSWORD=password

REDIS_PASSWORD=password
```

### Backend .env

```env
PORT=3000

MONGO_URL=

JWT_SECRET=

REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=

EMAIL_USER=
EMAIL_PASS=
```

### Frontend .env

```env
VITE_SERVER_URL=http://localhost:3000/api/v1
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd project-name
```

### Run Using Docker

```bash
docker compose up --build
```

Run in detached mode:

```bash
docker compose up -d --build
```

---

## Application URLs

### Frontend

```text
http://localhost:4000
```

### Backend API

```text
http://localhost:3000/api/v1
```

### Mongo Express

```text
http://localhost:8081
```

### Redis Stack UI

```text
http://localhost:8001
```

---

## Available Backend Scripts

```bash
npm run dev
npm start
```

---

## Frontend Scripts

```bash
npm run dev
npm run build
npm run preview
```

---

## Authentication Flow

### Registration

```text
User Registration
      ↓
Send OTP
      ↓
Verify OTP
      ↓
Create Account
```

### Login

```text
User Login
      ↓
JWT Token Generated
      ↓
HTTP Only Cookie
      ↓
Authenticated User
```

### Forgot Password

```text
Enter Email
      ↓
Send OTP
      ↓
Verify OTP
      ↓
Create New Password
      ↓
Login
```

---

## Author

Jatin Kumar

Built with React, Node.js, MongoDB, Redis, and Docker.
