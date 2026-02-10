# Next.js Authentication with Better Auth

A **production-ready authentication system** built with **Next.js App Router** and **Better Auth**, featuring email/password auth, OAuth, role-based access, session management, and full account lifecycle features.

This project demonstrates how to build **secure, scalable authentication** in a modern Next.js application using **server components, Prisma, and PostgreSQL**.

## Features

### Core Stack

* **Next.js (App Router)**
* **Better Auth** (session-based authentication)
* **Prisma ORM**
* **PostgreSQL (Prisma Postgres)**
* **TypeScript-first setup**

### Authentication

* Email **sign-up** & **sign-in**
* **Email verification** (Resend)
* **Forgot password / Reset password**
* **Social login** with:

  * Google (OAuth)
  * GitHub (OAuth)

### User & Session Management

* **Custom User type** with additional fields (e.g. `role`)
* **Load session & user data on the server (SSR)**
* **Protected routes & layouts**
* **Request deduplication** using `React.cache`
* **Revoke all sessions** (logout everywhere)

### Authorization

* **Admin role support**
* Role-based UI & route protection
* Admin-only routes & components

### Account Management

* Update user **profile data**
* Upload & change **profile image**
* Change **email address**
* Change **password**

### Developer Experience

* Custom auth **hooks**

  * Password validation rules
  * Typed `APIError` handling
* Clean separation of **server vs client components**
* Predictable redirects using:

  * Route groups
  * `layout.tsx`
  * `usePathname`
  * `useSearchParams`

## Key Concepts Implemented

### Server-Side Session Loading (SSR)

* Sessions are fetched **on the server**
* No client-side auth flicker
* Works seamlessly with layouts and server components

### Request Deduplication

* Uses `React.cache` to prevent duplicate session queries per request

### Role-Based Access Control

* User roles stored in the database
* Admin routes and UI protected at layout & component level

## Database

* **Prisma** used for schema & migrations
* **PostgreSQL** as the primary database
* Custom `User` model with:

  * Role
  * Email verification state
  * Profile image
  * Timestamps

## Email & Security

* **Resend** for transactional emails:

  * Email verification
  * Password reset
* Secure token-based verification flows
* Session revocation support

## 🚀 Getting Started

### 1 Clone the repository

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

### 2 Install dependencies

```bash
npm install
```

### 3 Environment variables

Create a `.env` file:

```env
DATABASE_URL=postgresql://...
BETTER_AUTH_SECRET=your-secret
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
RESEND_API_KEY=...
```

### 4 Run Prisma

```bash
npx prisma migrate dev
npx prisma generate
```

### 5 Start the app

```bash
npm run dev
```

## 📜 License

MIT — feel free to use this project as a base for your own applications.

