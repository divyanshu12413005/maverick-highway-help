# Architecture

## System diagram

```text
Traveller browser (static HTML/CSS/JS; GitHub Pages compatible)
  ├── Geolocation API ── live position or labeled expressway reference point
  ├── Leaflet ── OpenStreetMap tiles
  ├── Maverick API client ── HTTP/JSON ── Express REST API
  │                                  └── JSON files (helpers, SOS, reminders)
  └── localStorage fallback when API is unavailable
```

## SOS data flow

1. The traveller taps SOS and chooses a problem type.
2. The browser requests geolocation. If the permission is denied or the API is unavailable, the screen says it is using the expressway reference point near Jewar. That location is marked as a sample location in the saved SOS payload.
3. The frontend selects a suitable helper category from the helper list, preferring the closest listing in that category by straight-line distance. Distance is calculated with the haversine formula; the displayed arrival time is an illustrative estimate derived from distance and is labeled sample data.
4. The frontend posts problem type, coordinates, and timestamp to `POST /api/sos`. If the API cannot be reached, the SOS payload is saved in browser localStorage and the screen reports demo mode.
5. WhatsApp and SMS links are composed on the device. Call 112 opens the device dialer. No helper dispatch or external emergency message is sent by this prototype.

## Helper selection

The API can sort helper listings by haversine distance from supplied coordinates. The prototype uses category suitability first (for example, a fuel request prefers a petrol pump, and a puncture prefers a mechanic), then the closest listing in that category. For problem types without a mapped category, it uses the closest available helper. This is a distance-based demonstration; it does not receive live availability or traffic data and does not claim real dispatch. All seeded helper listings are sample data.

## Storage and replacement

The API stores helpers and reminders in JSON files. SOS requests are appended to a JSON file on first write. These files make the demo easy to run; a production deployment should replace the storage adapter with a database and add authentication, consent, retention controls, verification, and operational dispatch integrations.
