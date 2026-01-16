const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory storage for submitted forms
const supportRequests = [];

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.post("/api/requests", (req, res) => {
  const { name, email, role, message } = req.body || {};

  if (!name || !email || !role || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const entry = {
    id: supportRequests.length + 1,
    name: String(name).trim(),
    email: String(email).trim(),
    role: String(role).trim(),
    message: String(message).trim(),
    submittedAt: new Date().toISOString(),
  };

  supportRequests.push(entry);
  return res.json({ message: "Saved", entry });
});

app.get("/api/requests", (_req, res) => {
  // Return the most recent 20 entries for quick inspection
  const recent = supportRequests.slice(-20).reverse();
  return res.json({ count: supportRequests.length, recent });
});

app.listen(PORT, () => {
  console.log(`Mini Healthcare Support app running on http://localhost:${PORT}`);
});
