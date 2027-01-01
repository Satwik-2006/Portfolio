const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.K_SERVICE ? "0.0.0.0" : "127.0.0.1";

// Load public web client config once at startup
let publicFirebaseConfig = null;
try {
  const raw = fs.readFileSync(path.join(ROOT, "firebase-applet-config.json"), "utf8");
  const parsed = JSON.parse(raw);
  publicFirebaseConfig = {
    apiKey: parsed.apiKey,
    authDomain: parsed.authDomain,
    projectId: parsed.projectId,
    storageBucket: parsed.storageBucket,
    messagingSenderId: parsed.messagingSenderId,
    appId: parsed.appId,
    firestoreDatabaseId: parsed.firestoreDatabaseId
  };
} catch (err) {
  console.warn("firebase-applet-config.json not found; running without cloud inbox config.");
}

// Security headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  next();
});

// Block direct HTTP access to backend, rules, config, and dot files
const BLOCKED_PATHS = new Set([
  "/server.js",
  "/package.json",
  "/package-lock.json",
  "/bun.lock",
  "/bun.lockb",
  "/firestore.rules",
  "/firebase-blueprint.json",
  "/firebase-applet-config.json",
  "/README.md"
]);

app.use((req, res, next) => {
  const reqPath = req.path || "/";
  if (
    reqPath.startsWith("/.") ||
    reqPath.startsWith("/node_modules") ||
    BLOCKED_PATHS.has(reqPath)
  ) {
    return res.status(404).end();
  }
  next();
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/firebase-config", (req, res) => {
  if (!publicFirebaseConfig) {
    return res.status(503).json({ error: "Inquiry inbox config unavailable." });
  }
  res.json(publicFirebaseConfig);
});

app.use(express.static(ROOT, { index: "index.html", dotfiles: "ignore" }));

// SPA fallback to index.html for unknown page routes
app.get("*", (req, res) => {
  res.sendFile(path.join(ROOT, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`Portfolio server listening at http://localhost:${PORT}`);
});
