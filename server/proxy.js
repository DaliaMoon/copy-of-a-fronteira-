// server/proxy.js
// Lightweight proxy to forward requests to Google Generative API.
// IMPORTANT: Do NOT store your API key in source control. Use a .env file or environment variables.

require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3002;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
  console.error('Missing GOOGLE_API_KEY in environment. Set it before running the proxy.');
}

// Simple rate limiter placeholder: in production replace with a robust solution
let requests = 0;
setInterval(() => { requests = 0; }, 60_000);

app.post('/api/genai/generate', async (req, res) => {
  try {
    if (!GOOGLE_API_KEY) return res.status(500).json({ error: 'Server not configured with API key' });

    // Basic abuse protection
    requests += 1;
    if (requests > 120) return res.status(429).json({ error: 'rate limit exceeded' });

    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'prompt required' });

    // Replace URL with the exact endpoint / model you have access to (Vertex AI / Generative Language)
    let googleUrl = 'https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate';

    // If GOOGLE_API_KEY looks like an API key (starts with 'AIza'), send it as query param.
    const isApiKey = typeof GOOGLE_API_KEY === 'string' && GOOGLE_API_KEY.startsWith('AIza');
    if (isApiKey) {
      googleUrl += `?key=${encodeURIComponent(GOOGLE_API_KEY)}`;
    }

    const headers = { 'Content-Type': 'application/json' };
    if (!isApiKey) {
      // For OAuth/service account tokens use Bearer
      headers['Authorization'] = `Bearer ${GOOGLE_API_KEY}`;
    }

    const resp = await fetch(googleUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        // For Generative Language API the request shape uses 'prompt' wrapper; adjust if needed.
        prompt,
      })
    });

    const data = await resp.json();
    if (!resp.ok) return res.status(resp.status).json(data);
    return res.json(data);
  } catch (err) {
    console.error('proxy error', err);
    return res.status(500).json({ error: 'internal proxy error' });
  }
});

app.listen(PORT, () => console.log(`GenAI proxy listening on http://localhost:${PORT}`));
