require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection Pool
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'khan_devlab_bbq'
});

// Function to Automatically Create Tables if not exist
const createTables = () => {
  const reservationTableQuery = `
    CREATE TABLE IF NOT EXISTS reservations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      reservation_date DATE NOT NULL,
      guests INT NOT NULL,
      special_requests TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const orderTableQuery = `
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      customer_name VARCHAR(255) NOT NULL,
      phone VARCHAR(50) NOT NULL,
      order_details TEXT NOT NULL,
      delivery_address TEXT NOT NULL,
      order_status VARCHAR(50) DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  db.query(reservationTableQuery, (err) => {
    if (err) console.error("Error creating reservations table:", err.message);
    else console.log("Reservations table verified/created successfully!");
  });

  db.query(orderTableQuery, (err) => {
    if (err) console.error("Error creating orders table:", err.message);
    else console.log("Orders table verified/created successfully!");
  });
};

// Test Connection & Initialize Tables
db.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed: ', err);
  } else {
    console.log('Connected to MySQL Database!');
    createTables();
    connection.release();
  }
});

// 1. Table Reservation Route
app.post('/api/reserve-table', (req, res) => {
  const { name, email, date, guests, requests } = req.body;
  const query = 'INSERT INTO reservations (name, email, reservation_date, guests, special_requests) VALUES (?, ?, ?, ?, ?)';
  
  db.query(query, [name, email, date, guests, requests], (err, result) => {
    if (err) {
      res.status(500).json({ success: false, error: err.message });
    } else {
      res.status(201).json({ success: true, message: 'Table reserved successfully!', id: result.insertId });
    }
  });
});

// 2. Online Order Route
app.post('/api/place-order', (req, res) => {
  const { name, phone, orderDetails, address } = req.body;
  const query = 'INSERT INTO orders (customer_name, phone, order_details, delivery_address) VALUES (?, ?, ?, ?)';
  
  db.query(query, [name, phone, orderDetails, address], (err, result) => {
    if (err) {
      res.status(500).json({ success: false, error: err.message });
    } else {
      res.status(201).json({ success: true, message: 'Order placed successfully!', id: result.insertId });
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});