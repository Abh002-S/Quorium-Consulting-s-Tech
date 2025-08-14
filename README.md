# Student API (Assignment)

A minimal REST API built with **Node.js/Express** that manages student data using **in-memory storage**.  
The API **initializes data by fetching from `https://dummyjson.com/users`** at server start and exposes the following endpoints:

- `GET /students` – Retrieve all students
- `POST /students` – Add a new student
- `GET /students/:id` – Retrieve a specific student by ID
- `GET /dashboard/stats` – Basic statistical data

## Prerequisites
- Node.js **v18+** (for native `fetch`)

## Setup & Run
```bash
npm install
npm start
# server starts on http://localhost:3000
```

> On first boot the server fetches data from `https://dummyjson.com/users` and normalizes it into a lean `student` schema.

## API Reference

### 1) GET /students
Returns all students currently stored in memory.

**Request**
```
GET http://localhost:3000/students
```

**Sample Response (truncated)**
```json
[
  {
    "id": 1,
    "firstName": "Terry",
    "lastName": "Medhurst",
    "age": 50,
    "gender": "male",
    "email": "atuny0@sohu.com",
    "phone": "+63 791 675 8914",
    "city": "Washington",
    "university": "Capitol University"
  }
]
```

### 2) GET /students/:id
Returns a single student by numeric ID.

**Request**
```
GET http://localhost:3000/students/1
```

**Possible Responses**
- **200 OK** with a student object
- **404 Not Found** if the student does not exist

### 3) POST /students
Adds a new student to the in-memory store. Returns the created resource with its server-assigned `id`.

**Request**
```
POST http://localhost:3000/students
Content-Type: application/json

{
  "firstName": "Ada",
  "lastName": "Lovelace",
  "age": 28,
  "gender": "female",
  "email": "ada@example.com",
  "phone": "+1 555 0100",
  "city": "London",
  "university": "University of London"
}
```

**Validation Rules**
- `firstName`, `lastName`, `email` (string, non-empty)
- `age` (integer, 1–120)
- `gender` (one of: `male`, `female`, `other`)

**Possible Responses**
- **201 Created** with the created student
- **400 Bad Request** with a list of validation errors

### 4) GET /dashboard/stats
Returns a small stats snapshot computed from the in-memory students.

**Request**
```
GET http://localhost:3000/dashboard/stats
```

**Sample Response**
```json
{
    "totalStudents": 31,
    "averageAge": "32.23",
    "genderDistribution": {
        "female": 17,
        "male": 14
    }
}

## Implementation Notes
- Uses **in-memory** array for storage (no database).
- On server start, performs a one-time fetch from `dummyjson.com/users` and maps fields to a simple schema.
- Provides minimal validation on `POST /students`.
- Clean, readable Express setup with `morgan` logging and `cors` enabled.

## Brief Implementation Summary
See **`Brief_Implementation_Summary.md`** for a concise description of architecture and decisions.
