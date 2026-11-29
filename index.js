// Sample Express API for HomeStack. Listens on PORT (HomeStack sets it).
const express = require('express');
const { VERSION } = require('./version');

const app = express();
const port = Number(process.env.PORT) || 3000;
const allowed = (process.env.CORS_ORIGIN || '').split(',').map((s) => s.trim()).filter(Boolean);

app.use((req, res, next) => {
  const origin = req.get('origin');
  if (origin && allowed.includes(origin)) {
    res.set('Access-Control-Allow-Origin', origin);
    res.set('Vary', 'Origin');
  }
  next();
});

app.get('/', (_req, res) => {
  res.json({ message: 'Hello from the HomeStack sample API', version: VERSION });
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`sample API listening on :${port} (version ${VERSION})`);
});
