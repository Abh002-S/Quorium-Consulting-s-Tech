# Brief Implementation Summary

**Tech:** Node.js (>=18), Express, morgan, cors.  
**Storage:** In-memory JavaScript array.  
**Data Initialization:** One-time `fetch` from `https://dummyjson.com/users` at server boot.

## Structure
- `src/app.js` — single-file Express server with routes:
  - `GET /students`
  - `GET /students/:id`
  - `POST /students`
  - `GET /dashboard/stats`
- Normalizes remote user data into a lean `student` schema.

## Key Decisions
- **Node 18+** to leverage native `fetch` and keep dependencies small.
- **In-memory store** to match assignment constraints and keep the code straightforward.
- **Validation** performed inline for simplicity (no external validation lib).
- **Stats** calculated on demand to avoid premature complexity.

## Future Enhancements (out of scope)
- Persist data to a database.
- Split routes/controllers/services into separate modules.
- Add pagination/filtering to `/students`.
- Add Joi/Zod for richer validation & error messages.
