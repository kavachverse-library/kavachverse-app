// KavachVerse V8.0 - Backend - AI Parallel
// Run: npm install express cors node-fetch
// Run: node server.js

const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const GEMINI_KEY = process.env.GEMINI_API_KEY; // NEVER in index.html - Only in Server

// 1. AI TRIP PLANNER
app.post('/api/ai-trip', async (req, res) => {
  let { city, days } = req.body;
  let prompt = `Safe travel plan for ${city} for ${days} days. Include: Weather risk, Road closed, Safe Hotel area, Nearest Hospital, Crowd risk, Police number. In simple Hindi + English. No fake data. If unsure, say check locally.`;
  let r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({contents:[{parts:[{text:prompt}]}]})
  });
  let d = await r.json();
  res.json({ answer: d.candidates[0].content.parts[0].text });
});

// 2. AI MEDICINE CHECK
app.post('/api/ai-medicine', async (req, res) => {
  let { medicine } = req.body;
  let prompt = `Medicine: ${medicine}. Give: Use, Dose general info, Expiry check tip, Allergy warning, When to see doctor. Add disclaimer: This is info only, not prescription. Ask doctor.`;
  let r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({contents:[{parts:[{text:prompt}]}]})
  });
  let d = await r.json();
  res.json({ answer: d.candidates[0].content.parts[0].text });
});

// 3. AI FAKE LINK CHECK
app.post('/api/ai-fake-link', async (req, res) => {
  let { url } = req.body;
  let prompt = `Check URL for scam risk: ${url}. Check: misspelling, fake bank, free prize scam, short link risk. Give SAFE / RISKY + 1 line reason. If unsure, say RISKY - Do not click.`;
  let r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({contents:[{parts:[{text:prompt}]}]})
  });
  let d = await r.json();
  res.json({ answer: d.candidates[0].content.parts[0].text });
});

app.listen(3000, () => console.log("KavachVerse AI Backend Running - Port 3000"));
