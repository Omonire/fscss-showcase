// Engineered by Omonire (github.com/omonire)
// Pulse demo SaaS - shared client helpers (session + task storage).

var PULSE_SESSION = "pulse.session";

// Read the stored session, or null when the visitor is signed out.
function pulseGetSession() {
  try {
    var raw = localStorage.getItem(PULSE_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function pulseSetSession(session) {
  localStorage.setItem(PULSE_SESSION, JSON.stringify(session));
}

function pulseClearSession() {
  localStorage.removeItem(PULSE_SESSION);
}

// "Ada Lovelace" -> "AL"
function pulseInitials(name) {
  var parts = String(name || "?").trim().split(/\s+/);
  var first = parts[0] ? parts[0].charAt(0) : "?";
  var second = parts[1] ? parts[1].charAt(0) : "";
  return (first + second).toUpperCase();
}

// Small JSON POST helper used by the auth forms.
async function pulseApi(url, data) {
  var res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data || {})
  });
  var json = await res.json().catch(function () {
    return { ok: false, message: "Unexpected response from server." };
  });
  if (!res.ok || !json.ok) {
    throw new Error(json.message || "Request failed.");
  }
  return json;
}

// Tasks are stored per user in the browser so the demo works with no database.
function pulseTasksKey(email) {
  return "pulse.tasks." + email;
}

function pulseLoadTasks(email) {
  try {
    var raw = localStorage.getItem(pulseTasksKey(email));
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function pulseSaveTasks(email, tasks) {
  localStorage.setItem(pulseTasksKey(email), JSON.stringify(tasks));
}

function pulseSeedTasks(email) {
  var seeded = "pulse.seeded." + email;
  if (localStorage.getItem(seeded)) return pulseLoadTasks(email);

  var now = Date.now();
  var sample = [
    { id: "t1", title: "Design the onboarding flow", done: false, createdAt: now - 300000 },
    { id: "t2", title: "Invite the team to Pulse", done: true, createdAt: now - 600000 },
    { id: "t3", title: "Ship the first release", done: false, createdAt: now - 900000 }
  ];
  pulseSaveTasks(email, sample);
  localStorage.setItem(seeded, "1");
  return sample;
}
