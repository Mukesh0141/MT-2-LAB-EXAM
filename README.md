# MT2-LABEXAM — College Event Registration Application

**Full Stack Development: Web Designing Workshop-3, Semester 3 (Set G)**  
**Technology Stack:** Node.js (ES Modules), Express.js, MongoDB (`mongosh`)

---

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- events.mongodb.js
|-- screenshots/
```

---

## Setup Instructions

1. Clone the repository and enter the project directory:
   ```bash
   git clone https://github.com/Mukesh0141/MT-2-LAB-EXAM.git
   cd MT2-LABEXAM
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## Part A: Express.js REST API (`expressApp.js`)

Start the Express server on port `3000`:

```bash
node expressApp.js
```

Expected console output:
```text
Express Server running at http://localhost:3000
```

### API Endpoints

| Method | Endpoint | Description | Success / Error Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Welcome page for the college fest (HTML) | `200` |
| `GET` | `/rules` | List of three event rules using `<ul>` (HTML) | `200` |
| `GET` | `/events` | Retrieve all events (JSON) | `200` |
| `GET` | `/events/:id` | Retrieve a single event by `id` (JSON) | `200`, `404` |
| `POST` | `/events` | Add a new event | `201`, `400`, `409` |
| `PUT` | `/events/:id` | Update event details without changing `id` | `200`, `400`, `404` |
| `DELETE` | `/events/:id` | Delete an event by `id` | `200`, `404` |
| `POST` | `/events/:id/register` | Register one student (decrements `seatsLeft` by 1) | `200`, `400`, `404` |
| `*` | Unknown routes | Catch-all JSON 404 handler | `404` |
| Error MW | Invalid JSON / Server error | Returns `400` for malformed JSON, `500` otherwise | `400`, `500` |

### Sample `POST /events` Request Body

```json
{
  "id": 4,
  "name": "Poster Making",
  "club": "Art Club",
  "category": "Cultural",
  "fee": 80,
  "seatsLeft": 25
}
```

---

## Part B: MongoDB Queries (`events.mongodb.js`)

Run `events.mongodb.js` in `mongosh` or MongoDB Compass:

```bash
mongosh --file events.mongodb.js
```

### Implemented Queries

- **Setup:** Switches to `eventsDB` and inserts 6 initial event documents into `db.events`.
- **Q5 (New event):** Inserts `id: 7` (`"AI Workshop"`, Coding Club, Technical, fee `180`, `seatsLeft: 25`) and displays all Technical events.
- **Q6 (Fee search):** Displays only `name` and `fee` for events with `fee` between `100` and `250` inclusive.
- **Q7 (Open registrations):** Lists Technical and Business events with `seatsLeft >= 1`, sorted by `fee` ascending.
- **Q8 (Fee revision):** Increases `fee` of all Cultural events by `25` (`$inc`) and adds `"featured"` to `tags` of event `id: 1` without duplicates (`$addToSet`).
- **Q9 (End-of-day registration update):** Uses a single ordered `bulkWrite()` call to insert event `id: 8`, decrement `seatsLeft` of event `4` by `5`, upsert event `12` with `fee: 120`, and delete all events with `seatsLeft: 0`.

---

## Screenshots

All verification screenshots (running server, HTML pages, GET/POST/PUT/DELETE/register/error responses, and MongoDB Q5–Q9 outputs) are saved in the [`screenshots/`](./screenshots/) folder.
