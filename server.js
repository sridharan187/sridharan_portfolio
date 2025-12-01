const express = require('express');
const mysql = require('mysql2');   // use mysql2
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Acer@123',
  database: 'portfolio_db'
});

db.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.stack);
    return;
  }
  console.log('✅ Connected to database.');
});

// POST: Save contact form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log("Received:", name, email, message);

  const sql = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)';
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("MySQL Error:", err);
      return res.status(500).json({ success: false, message: "Database insert failed" });
    }
    res.json({ success: true, id: result.insertId });
  });
});

// GET: Retrieve contacts (for testing)
app.get('/api/contacts', (req, res) => {
  db.query('SELECT * FROM contacts', (err, results) => {
    if (err) return res.status(500).json({ success: false, error: err });
    res.json(results);
  });
});

app.listen(3001, () => console.log('🚀 Server running on port 3001'));
