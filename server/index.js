const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// הגדרת חיבור למסד הנתונים
const pool = new Pool({
  user: process.env.DB_USER || 'user',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'flights_db',
  password: process.env.DB_PASS || 'password',
  port: 5432,
});

// בדיקת תקינות (Health Check)
app.get('/', (req, res) => {
  res.send('Flight Booking API is running');
});

// שליפת טיסות
app.get('/api/flights', async (req, res) => {
  try {
    // נסה למשוך נתונים אם הטבלה קיימת
    const result = await pool.query('SELECT * FROM flights');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});