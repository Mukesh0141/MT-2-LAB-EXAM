import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initial in-memory store of college fest events
const events = [
  {
    id: 1,
    name: "Web Dev Bootcamp",
    club: "Coding Club",
    category: "Technical",
    fee: 200,
    seatsLeft: 30,
  },
  {
    id: 2,
    name: "Photography Walk",
    club: "Photo Club",
    category: "Cultural",
    fee: 100,
    seatsLeft: 15,
  },
  {
    id: 3,
    name: "24-Hour Hackathon",
    club: "Coding Club",
    category: "Technical",
    fee: 300,
    seatsLeft: 12,
  },
];

/**
 * Find an event by its numeric id parameter.
 */
const findEventById = (rawId) => {
  const numericId = Number(rawId);
  if (Number.isNaN(numericId)) return undefined;
  return events.find((event) => event.id === numericId);
};

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>College Cultural Fest - Event Registration</title>
</head>
<body>
  <h1>Welcome to the Annual College Cultural &amp; Tech Fest!</h1>
  <p>Explore exciting events, check available seats, and register online.</p>
</body>
</html>`);
});

app.get("/rules", (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Event Rules</title>
</head>
<body>
  <h1>College Fest Event Rules</h1>
  <ul>
    <li>Carry a valid college ID card to every event venue.</li>
    <li>Complete registration before seats run out; on-spot entry is subject to availability.</li>
    <li>Report to the event desk at least 15 minutes prior to the scheduled start time.</li>
  </ul>
</body>
</html>`);
});

// Q2. JSON responses
app.get("/events", (req, res) => {
  res.status(200).json(events);
});

app.get("/events/:id", (req, res) => {
  const event = findEventById(req.params.id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  return res.status(200).json(event);
});

// Q3. Add, update, delete events, and register students
app.post("/events", (req, res) => {
  const { id, name, club, category, fee, seatsLeft } = req.body ?? {};

  const hasMissingField =
    id === undefined ||
    id === null ||
    typeof id !== "number" ||
    Number.isNaN(id) ||
    typeof name !== "string" ||
    !name.trim() ||
    typeof club !== "string" ||
    !club.trim() ||
    typeof category !== "string" ||
    !category.trim() ||
    seatsLeft === undefined ||
    seatsLeft === null ||
    typeof seatsLeft !== "number" ||
    Number.isNaN(seatsLeft) ||
    seatsLeft < 0;

  if (hasMissingField) {
    return res.status(400).json({
      message: "All fields (id, name, club, category, fee, seatsLeft) are required with valid values",
    });
  }

  if (typeof fee !== "number" || Number.isNaN(fee) || fee <= 0) {
    return res.status(400).json({ message: "Fee must be a positive number" });
  }

  if (events.some((event) => event.id === id)) {
    return res.status(409).json({ message: `Event with id ${id} already exists` });
  }

  const newEvent = {
    id,
    name: name.trim(),
    club: club.trim(),
    category: category.trim(),
    fee,
    seatsLeft,
  };

  events.push(newEvent);
  return res.status(201).json({
    message: "Event added successfully",
    event: newEvent,
  });
});

app.put("/events/:id", (req, res) => {
  const event = findEventById(req.params.id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const { name, club, category, fee, seatsLeft } = req.body ?? {};

  if (fee !== undefined && (typeof fee !== "number" || Number.isNaN(fee) || fee <= 0)) {
    return res.status(400).json({ message: "Fee must be a positive number" });
  }

  if (
    seatsLeft !== undefined &&
    (typeof seatsLeft !== "number" || Number.isNaN(seatsLeft) || seatsLeft < 0)
  ) {
    return res.status(400).json({ message: "seatsLeft must be a non-negative number" });
  }

  if (typeof name === "string" && name.trim()) event.name = name.trim();
  if (typeof club === "string" && club.trim()) event.club = club.trim();
  if (typeof category === "string" && category.trim()) event.category = category.trim();
  if (fee !== undefined) event.fee = fee;
  if (seatsLeft !== undefined) event.seatsLeft = seatsLeft;

  return res.status(200).json({
    message: "Event updated successfully",
    event,
  });
});

app.delete("/events/:id", (req, res) => {
  const numericId = Number(req.params.id);
  const index = Number.isNaN(numericId)
    ? -1
    : events.findIndex((event) => event.id === numericId);

  if (index === -1) {
    return res.status(404).json({ message: "Event not found" });
  }

  const [deletedEvent] = events.splice(index, 1);
  return res.status(200).json({
    message: "Event deleted successfully",
    event: deletedEvent,
  });
});

app.post("/events/:id/register", (req, res) => {
  const event = findEventById(req.params.id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (event.seatsLeft <= 0) {
    return res.status(400).json({ message: "No seats left for this event" });
  }

  event.seatsLeft -= 1;
  return res.status(200).json({
    message: "Student registered successfully",
    event,
  });
});

// Q4. Error handling: unknown routes (404)
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Q4. Error-handling middleware: invalid JSON (400) and other server errors (500)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
