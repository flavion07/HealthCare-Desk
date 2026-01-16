# Mini Healthcare Support Web App (Concept-Level)

A lightweight web app for an NGO to capture support requests and provide quick healthcare FAQs using rule-based logic. No database or authentication; everything is intentionally simple and beginner-friendly.

## What it does
- Collects a name, email, role (Patient / Volunteer / General Support), and a short message.
- Validates inputs in the browser and sends them to a tiny Express server.
- Stores submissions in-memory (clears when the server restarts) and shows the most recent items.
- Includes a rule-based FAQ assistant that matches keywords (e.g., fever, first aid, stress, hydration, volunteer, appointment) and replies instantly.

## Tech stack
- Frontend: HTML, CSS, vanilla JavaScript.
- Backend: Node.js with Express (static file hosting + JSON API).
- Data: In-memory array.
- AI/automation idea: Rule-based FAQ keyword matcher (no external services).

## Why this helps a healthcare NGO
- Fast triage: Captures requests and offers quick, consistent guidance without storing real patient data.
- Low friction: Runs locally, no setup beyond Node.js, no database or auth.
- Extensible: Add more FAQ rules or routing logic as needs grow.

## Getting started
1. Prerequisite: Node.js 18+ installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the app:
   ```bash
   npm start
   ```
4. Open http://localhost:3000 in your browser.

## Project structure
- /public — static assets (HTML, CSS, JS)
- /server — Express server
- package.json — scripts and deps
- README.md — this guide

## How the automation works (FAQ assistant)
- A small set of predefined FAQs with keyword lists.
- When the user asks a question, the app lowercases the text and checks for keyword presence.
- The first matching FAQ returns a helpful response; otherwise, a fallback message asks for more detail.

## Extending the concept
- Add more FAQ items and keywords in public/app.js.
- Adjust the role-based auto-response messages in public/app.js.
- Swap in persistent storage (e.g., SQLite) if you later need to keep submissions.

## Notes and cautions
- Demo only; do not enter real patient data.
- Data lives only in-memory; restarting the server clears it.
- No authentication is included.
