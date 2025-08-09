// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// ====== middleware ======
app.use(cors({ origin: 'http://localhost:5173' })); // sesuaikan kalau frontend beda
app.use(express.json());

// ====== health check ======
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'TaskHub API running' });
});

// ====== routes ======
const taskRoutes = require('./routes/taskRoutes');  // <-- pastikan path & nama file benar
app.use('/tasks', taskRoutes);                      // <-- jadikan endpoint /tasks

// ====== db connect ======
const MONGO_URL = process.env.MONGO_URL;
if (!MONGO_URL) {
  console.error('Missing MONGO_URL in .env');
  process.exit(1);
}

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log('MongoDB connected');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('Mongo connect error:', err.message);
    process.exit(1);
  });
