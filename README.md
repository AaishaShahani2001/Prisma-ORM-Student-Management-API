# Student Management API

REST API for creating, reading, updating, and deleting student records. The server is Node.js and Express. Student data is stored in MySQL through Prisma.

## Tech stack

- Node.js (ES modules)
- Express 5
- Prisma 7 with the MariaDB driver adapter
- MySQL

## Project layout

```
Student Management API/
├── backend/
│   ├── server.js                      # Express app (port 5000)
│   ├── routes/studentRoutes.js        # /api/students routes
│   ├── controllers/studentController.js
│   ├── lib/prisma.js                  # Prisma Client + MySQL adapter
│   ├── prisma/schema.prisma           # Student model
│   ├── prisma/seed.js                 # Sample students
│   ├── prisma/migrations/             # SQL migrations
│   ├── prisma7.config.ts              # Prisma config and seed command
│   └── generated/prisma/              # Generated client (not committed)
└── Postman API Checking/              # Screenshots of each endpoint
```

## Prerequisites

- Node.js 22
- MySQL running locally
- npm

## Setup

From the `backend` folder:

```powershell
cd backend
npm install
copy .env.example .env
```

Edit `backend/.env` and set your MySQL user, password, host, and database name:

```
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/student_management"
```

Create the database in MySQL, then apply the migration, generate the client, and load sample data:

```powershell
npx prisma migrate dev
npx prisma generate
npx prisma db seed
```

`prisma generate` is required after install. Prisma writes a TypeScript client into `backend/generated/prisma`, and that folder is gitignored. `server.js` registers `tsx` so `node server.js` can load those `.ts` files.

## Run

```powershell
cd backend
npm start
```

`npm start` runs `node server.js`. The API is at [http://localhost:5000](http://localhost:5000).

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Welcome check |
| `POST` | `/api/students` | Create a student |
| `GET` | `/api/students` | List students |
| `GET` | `/api/students/:id` | Get one student |
| `PUT` | `/api/students/:id` | Update a student |
| `DELETE` | `/api/students/:id` | Delete a student |

### Student fields

| Field | Type | Notes |
| --- | --- | --- |
| `id` | integer | Assigned by the database |
| `firstName` | string | Required on create |
| `lastName` | string | Required on create |
| `email` | string | Required on create, must be unique |
| `age` | integer | Required on create |
| `course` | string | Required on create |
| `createdAt` | datetime | Set on insert |
| `updatedAt` | datetime | Set on insert and update |

Create body:

```json
{
  "firstName": "John",
  "lastName": "Smith",
  "email": "john@example.com",
  "age": 21,
  "course": "Computer Science"
}
```

Update accepts any subset of `firstName`, `lastName`, `email`, `age`, and `course`.

### Status codes

| Code | When |
| --- | --- |
| `200` | List, get, update, or delete succeeded |
| `201` | Student created |
| `400` | Create body is missing a field, or `:id` is not a positive integer |
| `404` | No student with that id |
| `409` | Email is already used |
| `500` | Database or server error |

Successful responses use `{ "message": "...", "data": ... }`. Delete returns the message only. Errors return `{ "message": "..." }`.

Screenshots of these requests are in `Postman API Checking/`.

## Useful commands

Run these from `backend`:

| Command | What it does |
| --- | --- |
| `npm start` | Start the API |
| `npx prisma generate` | Rebuild the Prisma client after schema changes |
| `npx prisma migrate dev` | Apply schema changes and create a migration |
| `npx prisma db seed` | Insert the sample students in `prisma/seed.js` |
| `npx prisma studio` | Open a browser view of the database |
