const express = require('express');
const { Pool } = require('pg');
const app = express();
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  database: 'weather',
  user: 'admin',
  password: 'password',
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/weather', async (req, res) => {
  const cities = [
    { city: 'Paris', temp: Math.round(10 + Math.random() * 20), condition: 'Nuageux' },
    { city: 'Lyon', temp: Math.round(12 + Math.random() * 18), condition: 'Ensoleillé' },
    { city: 'Marseille', temp: Math.round(15 + Math.random() * 15), condition: 'Venteux' },
  ];
  try {
    await pool.query(`INSERT INTO searches(city, queried_at) VALUES($1, NOW())`, ['all']);
  } catch (e) { /* DB optionnelle */ }
  res.json(cities);
});

app.get('/api/history', async (req, res) => {
  try {
    const r = await pool.query('SELECT * FROM searches ORDER BY queried_at DESC LIMIT 10');
    res.json(r.rows);
  } catch (e) {
    res.json([]);
  }
});

app.listen(3001, () => console.log('Backend up on 3001'));