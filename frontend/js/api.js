"use strict";
(function () {
  const API_BASE = new URLSearchParams(location.search).get("api") || "http://localhost:3000/api";
  async function request(path, options) {
    const response = await fetch(API_BASE + path, { headers: { "Content-Type": "application/json" }, ...options });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
    return data;
  }
  const local = {
    get(key) { try { return JSON.parse(localStorage.getItem("maverick." + key)) || []; } catch (_) { return []; } },
    set(key, value) { localStorage.setItem("maverick." + key, JSON.stringify(value)); }
  };
  window.MaverickAPI = {
    base: API_BASE,
    health: () => request("/health"),
    helpers: async (lat, lng) => { try { return (await request(`/helpers?lat=${encodeURIComponent(lat)}&lng=${encodeURIComponent(lng)}`)).helpers; } catch (_) { return null; } },
    allHelpers: async () => { try { return (await request("/helpers")).helpers; } catch (_) { return null; } },
    registerHelper: async helper => {
      try { return (await request("/helpers", { method: "POST", body: JSON.stringify(helper) })).helper; }
      catch (error) { const items = local.get("helpers"); const saved = { ...helper, id: "local-" + Date.now(), sample: false, localOnly: true }; items.push(saved); local.set("helpers", items); return saved; }
    },
    sos: async payload => { try { return await request("/sos", { method: "POST", body: JSON.stringify(payload) }); } catch (error) { const items = local.get("sos"); items.push({ ...payload, id: "local-" + Date.now() }); local.set("sos", items); return { local: true }; } },
    reminders: async () => { try { return (await request("/reminders")).reminders; } catch (_) { return local.get("reminders"); } },
    saveReminder: async reminder => { try { return (await request("/reminders", { method: "POST", body: JSON.stringify(reminder) })).reminder; } catch (_) { const items = local.get("reminders"); const saved = { ...reminder, id: "local-" + Date.now() }; items.push(saved); local.set("reminders", items); return saved; } },
    deleteReminder: async id => { try { await request("/reminders/" + encodeURIComponent(id), { method: "DELETE" }); } catch (_) { local.set("reminders", local.get("reminders").filter(item => item.id !== id)); } },
    local
  };
})();
