const os = require('os');
const express = require('express');
const { Pool } = require('pg');
const VERSION = require('./version');

const PORT = Number(process.env.PORT || 5001);

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  connectionTimeoutMillis: 2000,
});

// A lost database connection must not crash the server.
pool.on('error', (err) => console.error('database error:', err.message));

const app = express();
app.use(express.json());

// Liveness: the Node process is up. Does not touch the database.
app.get('/api/healthz', (req, res) => {
  res.json({ status: 'ok' });
});

// Readiness: 200 only when the database answers.
app.get('/api/ready', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ready' });
  } catch (err) {
    res.status(503).json({ status: 'database not reachable', error: err.message });
  }
});

// Which version answered, and from which container.
app.get('/api/version', (req, res) => {
  res.json({ version: VERSION, host: os.hostname() });
});

app.get('/api/books', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, author, borrowed_by FROM books ORDER BY id'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/books', async (req, res) => {
  const { title, author, borrowed_by } = req.body || {};
  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO books (title, author, borrowed_by) VALUES ($1, $2, $3) RETURNING id, title, author, borrowed_by',
      [title, author, borrowed_by || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const server = app.listen(PORT, () => {
  console.log(`Campus Library backend ${VERSION} listening on port ${PORT}`);
  console.log(`database: ${process.env.DB_USER}@${process.env.DB_HOST}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME}`);
});

// Kubernetes and Docker stop a container with SIGTERM.
process.on('SIGTERM', () => {
  server.close(() => pool.end().then(() => process.exit(0)));
});
