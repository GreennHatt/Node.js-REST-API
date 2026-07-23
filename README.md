# Node Learning — Courses REST API

A small REST API built with **Express** for practicing core backend concepts: routing, request validation, and CRUD operations. Data is stored in memory (a plain JavaScript array) — there is no database, so all data resets whenever the server restarts.

## Features

- Full CRUD for a single `course` resource (`{ id, name }`)
- Request validation with **Joi** — rejects invalid input with a clear 400 message
- Simple, dependency-light codebase ideal for learning Express fundamentals

## Tech stack

| Layer | Choice |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Validation | Joi |
| Storage | In-memory array (no database) |

## Project structure

```
Node-Learning/
├── index.js           # entire app: routes, validation, and server startup
├── package.json
└── message.txt         # scratch notes, not used by the app
```

## Getting started

### Prerequisites
- Node.js 18+

### Install
```bash
git clone <your-repo-url>
cd Node-Learning
npm install
```

### Run
```bash
npm run dev     # nodemon, restarts on file changes
npm start       # plain node
```

By default the server listens on **port 3000** (or the port in the `PORT` environment variable). Visit `http://localhost:3000` — you should see `Hello World`.

## API reference

Base URL (local): `http://localhost:3000`

All responses are JSON except plain-text error messages on 400/404.

### GET /
Health/sanity check. Returns `Hello World`.

### GET /api/courses
Returns all courses.

**Response 200**
```json
[
  { "id": 1, "name": "Course1" },
  { "id": 2, "name": "Course2" },
  { "id": 3, "name": "Course3" }
]
```

### GET /api/courses/:id
Returns a single course by numeric ID.

**Response 200** — course object
**Response 404** — `Course not found.`

### POST /api/courses
Creates a new course.

**Body**
```json
{ "name": "Course4" }
```

| Field | Type | Required | Rules |
|---|---|---|---|
| name | string | yes | minimum 3 characters |

**Response 201** — created course, e.g. `{ "id": 4, "name": "Course4" }`
**Response 400** — validation error message (plain text)

### PUT /api/courses/:id
Updates an existing course's name.

**Body**
```json
{ "name": "Updated Course Name" }
```

**Response 200** — updated course
**Response 404** — `Course not found.`
**Response 400** — validation error message

### DELETE /api/courses/:id
Deletes a course.

**Response 200** — the deleted course object
**Response 404** — `Course not found.`

## Testing the API

```bash
# List all courses
curl http://localhost:3000/api/courses

# Get one course
curl http://localhost:3000/api/courses/1

# Create a course
curl -X POST http://localhost:3000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"name": "New Course"}'

# Update a course
curl -X PUT http://localhost:3000/api/courses/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Renamed Course"}'

# Delete a course
curl -X DELETE http://localhost:3000/api/courses/1
```

A Postman collection is also included under `postman/` — import it into Postman to try the endpoints without curl.

## Known limitations (by design, since this is a learning project)

- **No persistence** — data lives in memory and resets on every restart/deploy. Fine for practicing routing/validation; not suitable for real use without swapping in a database.
- **No authentication** — every endpoint is open.
- **IDs are re-used after deletion isn't handled** — new IDs are simply `courses.length + 1`, so deleting and re-adding can produce duplicate IDs. Worth fixing if you extend this into a bigger project.

## Deployment

See the deployment walkthrough for Render 
