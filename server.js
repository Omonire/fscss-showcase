// Engineered by Omonire (github.com/omonire)
// FSCSS showcase server with simple demo APIs.

const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(publicDir));

// Small helper to keep demo responses consistent.
function ok(res, data) {
  return res.json(Object.assign({ ok: true }, data || {}));
}

app.get("/health", function (req, res) {
  ok(res, { service: "fscss-showcase" });
});

// Newsletter/signup demo endpoint.
app.post("/api/newsletter", function (req, res) {
  var email = String(req.body.email || "").trim();
  if (!email || email.indexOf("@") === -1) {
    return res.status(400).json({ ok: false, message: "Please enter a valid email." });
  }
  ok(res, { message: "Thanks! " + email + " has been added to the demo list." });
});

// Contact/admission/inquiry demo endpoint.
app.post("/api/contact", function (req, res) {
  var name = String(req.body.name || "").trim();
  var email = String(req.body.email || "").trim();
  var message = String(req.body.message || "").trim();
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, message: "Please complete all required fields." });
  }
  ok(res, { message: "Thanks " + name + "! Your message was received." });
});

// Simple demo auth endpoint (no real authentication).
app.post("/api/auth/google", function (req, res) {
  var email = String(req.body.email || "").trim();
  if (!email || email.indexOf("@") === -1) {
    return res.status(400).json({ ok: false, message: "Enter a valid email to continue." });
  }
  ok(res, { message: "Signed in as " + email + " (demo).", redirect: "/template/google-signin/dashboard.html" });
});

// Ecommerce demo order endpoint.
app.post("/api/order", function (req, res) {
  var item = String(req.body.item || "item").trim();
  ok(res, { message: "Demo order placed for " + item + "." });
});

// Full template listing page.
app.get(["/templates", "/templates/"], function (req, res) {
  res.sendFile(path.join(publicDir, "templates.html"));
});

// Template routes.
app.get("/template/:slug", function (req, res) {
  res.sendFile(path.join(publicDir, "template", req.params.slug, "index.html"));
});

app.get("/template/:slug/:page", function (req, res) {
  var page = req.params.page;
  if (page.indexOf(".") === -1) page += ".html";
  res.sendFile(path.join(publicDir, "template", req.params.slug, page));
});

app.listen(port, function () {
  console.log("FSCSS showcase running on " + port);
});
