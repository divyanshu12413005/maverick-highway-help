"use strict";
const router = require("express").Router();
const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "..", "data", "helpers.json");
const types = ["Mechanic", "Petrol pump", "UP 112 / expressway patrol", "Dhaba / food stop", "Truck rest stop", "Towing", "Other"];
const read = () => JSON.parse(fs.readFileSync(file, "utf8"));
const write = value => fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
function distanceKm(a, b) {
  const rad = n => n * Math.PI / 180, dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}
router.get("/", (req, res) => {
  let items = read();
  const hasLat = req.query.lat !== undefined, hasLng = req.query.lng !== undefined;
  if (hasLat !== hasLng) return res.status(400).json({ error: "lat and lng must be supplied together" });
  if (hasLat) {
    const lat = Number(req.query.lat), lng = Number(req.query.lng);
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) return res.status(400).json({ error: "Valid latitude and longitude are required" });
    items = items.map(h => ({ ...h, distanceKm: Number(distanceKm({ lat, lng }, h).toFixed(2)) })).sort((a, b) => a.distanceKm - b.distanceKm);
  }
  res.json({ helpers: items, sampleDataIncluded: items.some(h => h.sample) });
});
router.post("/", (req, res) => {
  const { name, type, phone, place, lat, lng } = req.body || {};
  if (![name, type, phone, place].every(v => typeof v === "string" && v.trim())) return res.status(400).json({ error: "name, type, phone, and place are required" });
  if (!types.includes(type)) return res.status(400).json({ error: "Unsupported helper type" });
  const cleanPhone = phone.replace(/[\s-]/g, "");
  if (!/^[6-9]\d{9}$/.test(cleanPhone)) return res.status(400).json({ error: "Enter a valid 10-digit Indian mobile number" });
  if ((lat !== undefined || lng !== undefined) && (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180)) return res.status(400).json({ error: "lat and lng must be valid coordinates when supplied" });
  const helpers = read();
  const helper = { id: `helper-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name: name.trim(), type, phone: cleanPhone, place: place.trim(), ...(lat === undefined ? {} : { lat, lng }), sample: false };
  helpers.push(helper); write(helpers); res.status(201).json({ helper });
});
module.exports = router;
