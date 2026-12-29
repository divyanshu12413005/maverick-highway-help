# API reference

Base URL: `http://localhost:3000/api`. Requests and responses use JSON. Error responses use `{ "error": "..." }`. Seeded helper entries are explicitly marked `sample: true`.

## `GET /health`

Response: `200`

```json
{ "ok": true, "service": "Maverick API" }
```

## `POST /sos`

Records an SOS request for the demo. Allowed `problemType` values are Fuel finished, Vehicle breakdown, Puncture, Accident / medical, Safety concern, and Other. Coordinates are required; `time` is an ISO date string and defaults to the server time. `sampleLocation` is optional.

Request:

```json
{ "problemType": "Puncture", "latitude": 28.165, "longitude": 77.55, "time": "2026-12-29T10:00:00.000Z", "sampleLocation": true }
```

Response: `201`

```json
{ "sos": { "id": "sos-example", "problemType": "Puncture", "latitude": 28.165, "longitude": 77.55, "time": "2026-12-29T10:00:00.000Z", "sampleLocation": true }, "dispatchStatus": "Recorded for this demo; no live dispatch is connected." }
```

## `GET /helpers`

Lists seeded sample helpers and registered demo helpers. Optional `lat` and `lng` must be supplied together. When present, each result includes `distanceKm` and is sorted nearest first using the haversine formula.

Response: `200`

```json
{ "helpers": [{ "id": "sample-mechanic", "name": "Sharma Auto Repair", "type": "Mechanic", "place": "Near Jewar, Yamuna Expressway", "lat": 28.172, "lng": 77.558, "sample": true, "distanceKm": 1.04 }], "sampleDataIncluded": true }
```

## `POST /helpers`

Registers a demo helper. `name`, `type`, `phone`, and `place` are required. Type must be one of Mechanic, Petrol pump, UP 112 / expressway patrol, Dhaba / food stop, Truck rest stop, Towing, or Other. Phone must be a 10-digit Indian mobile beginning with 6–9. Optional coordinates must be supplied together.

Request:

```json
{ "name": "Example Auto Care", "type": "Mechanic", "phone": "9876543210", "place": "Near an expressway exit" }
```

Response: `201`

```json
{ "helper": { "id": "helper-example", "name": "Example Auto Care", "type": "Mechanic", "phone": "9876543210", "place": "Near an expressway exit", "sample": false } }
```

## `GET /reminders`

Response: `200`

```json
{ "reminders": [{ "id": "reminder-example", "type": "PUC", "date": "2027-01-31", "note": "Renew certificate" }] }
```

## `POST /reminders`

Allowed types are PUC, Insurance, Service, and Other. Date must use `YYYY-MM-DD`; note is optional and limited to 500 characters.

Request:

```json
{ "type": "PUC", "date": "2027-01-31", "note": "Renew certificate" }
```

Response: `201`

```json
{ "reminder": { "id": "reminder-example", "type": "PUC", "date": "2027-01-31", "note": "Renew certificate" } }
```

## `DELETE /reminders/:id`

Response: `200`

```json
{ "deleted": true, "id": "reminder-example" }
```

Unknown reminder IDs return `404`.
