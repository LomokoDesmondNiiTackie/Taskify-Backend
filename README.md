# Node.js + Prisma Backend Boilerplate
A modular, production-ready backend built with Node.js, Express, and Prisma ORM — designed for scalable SaaS platforms, project management systems, and real-time collaboration tools.
This backend demonstrates clean architecture, secure authentication, multi-tenant database relationships, and real-time event-driven notifications powered by Socket.io and Redis.

# Project Overview
This backend serves as the engine room of a professional web application.
It handles everything your frontend can’t do alone — like:
  User authentication (login, signup, JWT)
  Workspace and project management
  Task creation and tracking
  Team collaboration
  Real-time notifications
  Background jobs (like reminders and alerts)
  Secure and structured PostgreSQL database access
Everything in this system is tied to a userId, ensuring full ownership tracking and safe multi-tenant behavior.

| Layer               | Technology            | Description                              |
| ------------------- | --------------------- | ---------------------------------------- |
| **Runtime**         | Node.js               | JavaScript runtime for backend logic     |
| **Framework**       | Express.js            | HTTP framework for building APIs         |
| **ORM**             | Prisma                | Type-safe, modern ORM for PostgreSQL     |
| **Database**        | PostgreSQL            | Reliable and scalable SQL database       |
| **Real-time**       | Socket.io             | Event-based notifications                |
| **Caching / Queue** | Redis (via ioredis)   | Fast caching and event publishing        |
| **Security**        | Helmet, bcryptjs, JWT | Hardens API and secures credentials      |
| **Validation**      | Zod                   | Input validation and schema enforcement  |
| **Email Service**   | Resend                | Sends transactional or alert emails      |
| **Background Jobs** | Inngest               | Schedules background and recurring tasks |

# Project Dependencies
# Core Server
| Package                   | Role                                   |
| ------------------------- | -------------------------------------- |
| **express**               | Handles all API routes and requests    |
| **compression**           | Makes responses smaller and faster     |
| **cookie-parser**         | Reads cookies from browsers            |
| **cors**                  | Lets frontend apps talk to the backend |
| **helmet**                | Adds security headers                  |
| **express-async-handler** | Prevents async route crashes           |
| **express-rate-limit**    | Limits spam or abuse requests          |

# Database & ORM
| Package            | Role                                 |
| ------------------ | ------------------------------------ |
| **prisma**         | Manages database schema & migrations |
| **@prisma/client** | Connects your code to the database   |

# Authentication
| Package          | Role                             |
| ---------------- | -------------------------------- |
| **bcryptjs**     | Encrypts passwords before saving |
| **jsonwebtoken** | Creates secure login tokens      |

# Real-Time & Caching
| Package       | Role                                         |
| ------------- | -------------------------------------------- |
| **socket.io** | Sends instant updates between users          |
| **ioredis**   | Boosts speed, caching, and real-time pub/sub |

# Background Jobs & Email
| Package     | Role                                        |
| ----------- | ------------------------------------------- |
| **inngest** | Runs background or scheduled jobs           |
| **resend**  | Sends emails like verification or reminders |

# Validation
| Package | Role                                      |
| ------- | ----------------------------------------- |
| **zod** | Validates input and prevents invalid data |

# Installation & Setup
# 1. Clone the Repository
git clone github.com:LomokoDesmondNiiTackie/Taskify-Backend.git
cd TASKIFY

# 2. Install Dependencies
npm install

# 3. Create .env File
Add this file in your project root:

DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/yourdb?schema=public"
PORT=4000
JWT_SECRET="your-strong-secret-key"
REDIS_URL="redis://localhost:6379"
RESEND_API_KEY="your_resend_key"

# Database Setup (Prisma + PostgreSQL)
# 1. Generate Prisma Client
npx prisma generate

# 2. Apply Database Migrations
npx prisma migrate dev --name init

# 3. View Database in Prisma Studio
npx prisma studio
