// Engineered by Omonire (github.com/omonire)
// Simple FSCSS showcase server for Vercel/Render.

const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");

app.use(express.static(publicDir));

// Clean template routes.
app.get("/template/:slug", function (req, res) {
  res.sendFile(path.join(publicDir, "template", req.params.slug, "index.html"));
});

app.get("/health", function (req, res) {
  res.json({ ok: true });
});

app.listen(port, function () {
  console.log("FSCSS showcase running on " + port);
});
