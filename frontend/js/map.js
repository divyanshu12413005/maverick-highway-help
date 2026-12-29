"use strict";
(function () {
  const fallback = { lat: 28.165, lng: 77.55, label: "Expressway reference point near Jewar, Yamuna Expressway" };
  let map, markers = [];
  window.MaverickMap = {
    fallback,
    render(location, helpers) {
      const origin = location || fallback;
      if (typeof L === "undefined") { document.getElementById("mapStatus").textContent = "Map tiles are unavailable. The helper list remains available as sample data."; return; }
      if (!map) { map = L.map("map").setView([origin.lat, origin.lng], 11); L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap contributors" }).addTo(map); }
      markers.forEach(marker => map.removeLayer(marker)); markers = [];
      markers.push(L.marker([origin.lat, origin.lng]).addTo(map).bindPopup(location?.live ? "Your live location" : "Expressway reference point"));
      (helpers || []).filter(h => Number.isFinite(h.lat) && Number.isFinite(h.lng)).forEach(h => markers.push(L.marker([h.lat, h.lng]).addTo(map).bindPopup(`${escapeText(h.name)} · Sample data`)));
      map.setView([origin.lat, origin.lng], 11); setTimeout(() => map.invalidateSize(), 100);
    }
  };
  function escapeText(value) { const el = document.createElement("span"); el.textContent = value; return el.innerHTML; }
})();
