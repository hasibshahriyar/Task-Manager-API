# Task Manager API

A production-ready RESTful Task Manager API built with **TypeScript**, **Express.js**, **PostgreSQL**, and **Prisma ORM**. This project demonstrates proficiency in backend development, clean code practices (DRY, SOLID), database design, and containerization with Docker.

## 🚀 Features

- **User Authentication** - JWT-based authentication with secure password hashing (bcrypt)
- **Task CRUD Operations** - Create, Read, Update, Delete tasks
- **Task Filtering** - Filter by status, priority, or search term
- **Task Statistics** - Get overview of task completion status
- **Input Validation** - Comprehensive request validation
- **Error Handling** - Centralized error handling middleware
- **Clean Architecture** - MVC pattern with separation of concerns
- **Database** - PostgreSQL with Prisma ORM
- **Docker Support** - Containerized database setup

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Containerization:** Docker

## 📁 Project Structure

```
src/
├── controllers/     # HTTP request handlers
├── lib/             # Prisma client singleton
├── middleware/      # Auth, error handling middleware
├── models/          # TypeScript interfaces & DTOs
├── repositories/    # Data access layer (Prisma)
├── routes/          # API route definitions
├── services/        # Business logic layer
├── utils/           # Helper functions & classes
└── index.ts         # Application entry point

prisma/
└── schema.prisma    # Database schema
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Docker Desktop
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/hasibshahriyar/task-manager-api.git
cd task-manager-api
```

2. **Install dependencies**
```bash
npm install
```

3. **Start PostgreSQL with Docker**
```bash
docker-compose up -d
```

4. **Set up environment variables**
```bash
cp .env.example .env
```

5. **Generate Prisma client and run migrations**
```bash
npx prisma generate
npx prisma migrate dev --name init
```

6. **Run in development mode**
```bash
npm run dev
```

### Docker Commands

```bash
# Start PostgreSQL container
npm run docker:up

# Stop PostgreSQL container
npm run docker:down

# Open Prisma Studio (database GUI)
npm run prisma:studio
```

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get token |
| GET | `/api/auth/me` | Get current user (protected) |

### Tasks (Protected - require Bearer token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| GET | `/api/tasks/stats` | Get task statistics |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Query Parameters (GET /api/tasks)

- `status` - Filter by status (TODO, IN_PROGRESS, COMPLETED, CANCELLED)
- `priority` - Filter by priority (LOW, MEDIUM, HIGH, URGENT)
- `search` - Search in title and description

## 📝 Example Requests

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123", "name": "John Doe"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

### Create Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title": "Complete project", "description": "Finish the API", "priority": "HIGH"}'
```

## 🗄️ Database Schema

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  name      String
  tasks     Task[]
}

model Task {
  id          String       @id @default(uuid())
  title       String
  description String
  status      TaskStatus   @default(TODO)
  priority    TaskPriority @default(MEDIUM)
  dueDate     DateTime?
  userId      String
  user        User         @relation(...)
}
```

## 🏗️ Architecture & Design Patterns

- **Repository Pattern** - Abstracts data persistence with Prisma
- **Service Layer** - Contains business logic
- **Controller Pattern** - Thin controllers, handles HTTP
- **Middleware Pattern** - Reusable request processing
- **Singleton Pattern** - Single Prisma client instance

## 📜 Clean Code Principles Applied

- **DRY (Don't Repeat Yourself)** - Reusable utilities and middleware
- **SOLID Principles** - Each class has single responsibility
- **Separation of Concerns** - Clear layer boundaries
- **Type Safety** - Full TypeScript coverage

## 👤 Author

**Shahriyar Hasib**
- GitHub: [@hasibshahriyar](https://github.com/hasibshahriyar)
- LinkedIn: [hasibshahriyar](https://linkedin.com/in/hasibshahriyar)

## 📄 License

This project is licensed under the MIT License.
