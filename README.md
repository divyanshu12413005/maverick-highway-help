# Maverick — Highway Help in Minutes

Maverick is a mobile-first highway help prototype for UP expressways, built by Team Maverick for Hack Uttar Pradesh 2026, track: Spatial Web & Smart Civic Infrastructure. It gives travellers a guided SOS flow, location sharing links, a map, nearby service listings, trip utilities, reminders, and a helper registration form.

## The problem

When a vehicle stops on an expressway, travellers may not know which services are nearby or how to explain their location to family. Maverick brings those actions together in a simple browser experience.

## Features

- SOS flow for fuel, breakdown, puncture, accident or medical, safety concern, and other issues.
- Browser location with a clear expressway reference point fallback when location is denied or unavailable.
- Suitable helper selection, nearby list with calculated distance and illustrative estimated time, plus WhatsApp, SMS, and Call 112 actions.
- Leaflet and OpenStreetMap map with location and helper pins.
- Fuel range check against a sample next-pump distance; food, washroom, and truck rest stop list.
- PUC, insurance, service, and other reminders with delete.
- Helper registration with Indian mobile number validation.
- Express API with JSON-file persistence and a localStorage demo fallback when the API is unavailable.

## Sample data declaration

All seeded helper records and stop listings are **sample data**. Distances calculated from seeded coordinates and the displayed arrival times are illustrative sample estimates. User-entered live coordinates can be used to calculate distance, but that does not make helper listings live. There is no live helper network, availability feed, or dispatch connection. When the backend is unavailable, registrations and reminders use browser localStorage and the UI identifies demo mode. SOS requests are recorded by the API or local demo storage; they are not sent to responders.

Vaididea ambulance integration is planned and pre-launch.

## Tech stack

- Frontend: HTML, CSS, vanilla JavaScript, Browser Geolocation API, localStorage fallback.
- Map: Leaflet with OpenStreetMap tiles.
- Backend: Node.js, Express, CORS, JSON files.

## Project structure

```text
maverick-highway-help/
  frontend/
    index.html
    css/style.css
    js/app.js
    js/api.js
    js/map.js
    assets/
  backend/
    server.js
    package.json
    routes/sos.js
    routes/helpers.js
    routes/reminders.js
    data/helpers.json
    .env.example
  docs/architecture.md
  docs/api.md
  README.md
  .gitignore
```

## Run the backend

Install Node.js 18 or newer. In a terminal:

```sh
cd maverick-highway-help/backend
npm install
npm start
```

The API listens on `http://localhost:3000`. `FRONTEND_ORIGIN` can be set in a `.env` file to restrict allowed browser origins. For local development, the default permits browser origins. JSON files under `backend/data` hold the demo records.

## Run the frontend

Serve `maverick-highway-help/frontend` as static files. For example, from the project root:

```sh
python -m http.server 8080 --directory maverick-highway-help/frontend
```

Open `http://localhost:8080`. The frontend uses `http://localhost:3000/api` by default. To point a hosted static site at an API, add `?api=https%3A%2F%2Fyour-api.example%2Fapi` to the page URL and configure backend CORS for that origin. Browser geolocation requires HTTPS or localhost. If the API is not reachable, helper sample data remains available and reminders/registrations fall back to localStorage.

To publish the frontend on GitHub Pages, publish the contents of the `frontend` directory. The frontend is static and does not require the backend to render or use its demo fallbacks.

## API

- `GET /api/health`
- `POST /api/sos`
- `GET /api/helpers?lat=&lng=` (coordinates optional but must be supplied together)
- `POST /api/helpers`
- `GET /api/reminders`
- `POST /api/reminders`
- `DELETE /api/reminders/:id`

Request and response examples, validation rules, and status behavior are in [docs/api.md](docs/api.md). System flow is in [docs/architecture.md](docs/architecture.md).

## Team

- Divyanshu Singh Chauhan, IIIT Sonepat
- Nayan Prakash, IIIT Sonepat

## Future plans

Validate and verify a real helper network, add consent-based dispatch and operational monitoring, replace JSON files with a database, and integrate emergency service workflows. Vaididea ambulance integration is planned and pre-launch.
