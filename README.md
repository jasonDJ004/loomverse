# LoomVerse

LoomVerse is a premium handloom textile marketplace featuring a cinematic 3D interface, secure multi-role authentication, online payments, and a robust admin panel.

## Features

- **Frontend:** React 18, Vite, Tailwind CSS, Zustand, GSAP
- **3D Interface:** Three.js, React Three Fiber, Drei
- **Backend:** Node.js, Express.js (REST API)
- **Database:** PostgreSQL via Prisma ORM
- **Auth:** JWT access tokens + refresh tokens (HTTP-only cookies)
- **Payments:** Razorpay integration (Coming Soon)
- **Storage:** Cloudinary for images (Coming Soon)

## Project Structure

- `/client` - Frontend React application
- `/server` - Backend Node/Express application

## Prerequisites

- Node.js v18+
- PostgreSQL

## Local Setup

### 1. Database Setup
Ensure PostgreSQL is running locally.

### 2. Backend Setup
```bash
cd server
cp .env.example .env
# Edit .env with your PostgreSQL credentials
npm install
npx prisma generate
npx prisma db push
npm run dev
```

### 3. Frontend Setup
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

## Environment Variables

### Backend (`server/.env`)
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_ACCESS_SECRET` - Secret for signing access tokens
- `JWT_REFRESH_SECRET` - Secret for signing refresh tokens
- `PORT` - Port to run the backend on (Default: 5002)
- `FRONTEND_URL` - URL of the frontend app
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` - Razorpay credentials
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` - Cloudinary credentials

### Frontend (`client/.env`)
- `VITE_API_URL` - URL of the backend API
- `VITE_RAZORPAY_KEY_ID` - Razorpay Key ID
