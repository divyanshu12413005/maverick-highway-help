"use strict";
const router = require("express").Router();
const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "..", "data", "sos.json");
const allowed = ["Fuel finished", "Vehicle breakdown", "Puncture", "Accident / medical", "Safety concern", "Other"];
router.post("/", (req, res) => {
  const { problemType, latitude, longitude, time } = req.body || {};
  if (!allowed.includes(problemType)) return res.status(400).json({ error: "A supported problemType is required" });
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90 || !Number.isFinite(longitude) || longitude < -180 || longitude > 180) return res.status(400).json({ error: "Valid latitude and longitude are required" });
  const timestamp = time === undefined ? new Date().toISOString() : time;
  if (typeof timestamp !== "string" || !Number.isFinite(Date.parse(timestamp))) return res.status(400).json({ error: "time must be a valid date string" });
  const record = { id: `sos-${Date.now()}`, problemType, latitude, longitude, time: timestamp, sampleLocation: Boolean(req.body.sampleLocation) };
  let rows = [];
  if (fs.existsSync(file)) rows = JSON.parse(fs.readFileSync(file, "utf8"));
  rows.push(record); fs.writeFileSync(file, JSON.stringify(rows, null, 2) + "\n");
  res.status(201).json({ sos: record, dispatchStatus: "Recorded for this demo; no live dispatch is connected." });
});
module.exports = router;
