# Booking App – Full-Stack Hotel Reservation System

A full-stack hotel booking web application built with React, Node.js (Express), and PostgreSQL (Prisma ORM). Users can browse hotels and rooms, register and log in securely, book rooms with date validation, and manage or cancel their reservations.

## Tech Stack
* **Frontend:** React, React Router, CSS
* **Backend:** Node.js, Express
* **Database & ORM:** PostgreSQL (Neon), Prisma
* **Security & Logging:** JWT (JSON Web Tokens), bcrypt, Winston Logger

## Features
* **Authentication & Authorization:** Secure user registration, login, and logout with hashed passwords (`bcrypt`) and JWT tokens.
* **Hotels & Rooms:** Browse available hotels, view hotel details, and inspect room specifications and pricing.
* **Smart Booking System:** Book rooms with server-side input validation and overlap prevention (prevents double-booking the same dates).
* **My Bookings Dashboard:** View active/upcoming reservations vs. past booking history, with the ability to cancel upcoming stays.
* **Audit & Error Logging:** Structured HTTP, info, and error logging via Winston.

## Prerequisites

Before you begin, ensure you have the following installed on your machine:
* [Git](https://git-scm.com)
* [Node.js](https://nodejs.org) (includes npm)

## Getting Started (Local Setup)

### 1. Clone the repository
```bash
git clone https://github.com/baror3/booking
cd booking
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory (based on `.env.example`) and add your credentials. You can get a free PostgreSQL DATABASE_URL by creating a project on Neon:
```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secret_key"
```
Generate the Prisma client, sync the database schema, and start the server:
```bash
npx prisma generate
npx prisma db push
node prisma/seed.js
node server.js
```

### 3. Frontend Setup
Open a new terminal in the root directory:
```bash
cd client
npm install
npm run dev
```

## License & Third-Party Libraries
See [all_licenses.md](./all_licenses.md) for full details and license links for all open-source dependencies used in this project.