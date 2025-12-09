// server/proxy.cjs (CommonJS)
require('dotenv').config();
const express = require('express');
const fetch = (...args) => import('node-fetch').then(({ default: f }) => f(...args));

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3002;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
  console.error('Missing GOOGLE_API_KEY in environment. Set it before running the proxy.');
}

let requests = 0;
setInterval(() => { requests = 0; }, 60_000);

// DEBUG ROUTE
app.post('/', async (req, res) => {
  return res.json({ msg: 'proxy root POST received', body: req.body });
});

app.post('/api/genai/generate', async (req, res) => {
  try {
    if (!GOOGLE_API_KEY) return res.status(500).json({ error: 'Server not configured with API key' });

    requests += 1;
    if (requests > 120) return res.status(429).json({ error: 'rate limit exceeded' });

    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'prompt required' });

    let googleUrl = 'https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate';
    const isApiKey = typeof GOOGLE_API_KEY === 'string' && GOOGLE_API_KEY.startsWith('AIza');
    if (isApiKey) {
      googleUrl += `?key=${encodeURIComponent(GOOGLE_API_KEY)}`;
    }

    const headers = { 'Content-Type': 'application/json' };
    if (!isApiKey) {
      headers['Authorization'] = `Bearer ${GOOGLE_API_KEY}`;
    }

    const resp = await fetch(googleUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ prompt }),
    });

    const data = await resp.text();
    // forward raw response text and status
    res.status(resp.status).send(data);
  } catch (err) {
    console.error('proxy error', err);
    return res.status(500).json({ error: 'internal proxy error' });
  }
});

app.listen(PORT, () => console.log(`GenAI proxy listening on http://localhost:${PORT}`));
