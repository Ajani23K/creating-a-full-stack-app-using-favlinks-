require('dotenv').config();
console.log("ENV LOADED?", process.env.DATABASE_URL);

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Test DB connection immediately
pool.connect((err, client, release) => {
  if (err) {
    console.error("❌ PG CONNECTION ERROR:", err);
  } else {
    console.log("✅ PG CONNECTED SUCCESSFULLY");
    release();
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ ok: true });
});

// GET all links
app.get('/links', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM links ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error("❌ /links ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// CREATE a link
app.post('/links', async (req, res) => {
  const { name, url } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO links (name, url) VALUES ($1, $2) RETURNING *',
      [name, url]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error("❌ /links POST ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE a link
app.delete('/links/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM links WHERE id = $1 RETURNING *',
      [req.params.id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error("❌ /links DELETE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// Start the server
const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
