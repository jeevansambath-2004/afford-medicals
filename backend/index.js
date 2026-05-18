import express from "express";
import cors from "cors";
import { logger } from "./logger.js";
import { placements, events, results } from "./data.js";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(logger);

app.get("/api/placements", (req, res) => res.json(placements));
app.get("/api/events", (req, res) => res.json(events));
app.get("/api/results", (req, res) => res.json(results));
app.get("/api/notifications", (req, res) => res.json({ notifications: [...placements, ...events, ...results] }));

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Notification server listening on http://127.0.0.1:${PORT}`);
});
