"use strict";
const router = require("express").Router();
const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "..", "data", "reminders.json");
const read = () => fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
const write = rows => fs.writeFileSync(file, JSON.stringify(rows, null, 2) + "\n");
router.get("/", (_req, res) => res.json({ reminders: read() }));
router.post("/", (req, res) => {
  const { type, date, note = "" } = req.body || {};
  if (typeof type !== "string" || !["PUC", "Insurance", "Service", "Other"].includes(type)) return res.status(400).json({ error: "A supported reminder type is required" });
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(`${date}T00:00:00Z`)) || new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) return res.status(400).json({ error: "A valid due date is required" });
  if (typeof note !== "string" || note.length > 500) return res.status(400).json({ error: "note must be text no longer than 500 characters" });
  const reminder = { id: `reminder-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, type, date, note: note.trim() };
  const rows = read(); rows.push(reminder); write(rows); res.status(201).json({ reminder });
});
router.delete("/:id", (req, res) => {
  const rows = read(), next = rows.filter(r => r.id !== req.params.id);
  if (next.length === rows.length) return res.status(404).json({ error: "Reminder not found" });
  write(next); res.json({ deleted: true, id: req.params.id });
});
module.exports = router;
