require('dotenv').config();

const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');

const logger = require('./middlewares/logger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const pesananGalonRoutes = require('./routes/pesananGalonRoutes');
const depotRoutes = require('./routes/depotRoutes');

const authRoutes = require('./routes/authRoutes');   // bersama require lainnya                      // sebelum app.use(notFoundHandler)

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET belum diisi di .env');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Middleware global ----------
app.use(logger);
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(express.json());

// ---------- Route dasar ----------
app.get('/', (req, res) => {
  res.send('API Depot Air Minum berjalan!');
});

// ---------- Route per modul ----------
app.use('/depot', depotRoutes);
app.use('/pesanan-galon', pesananGalonRoutes);
app.use('/auth', authRoutes);   

// ---------- Handler 404 dan error handler ----------
app.use(notFoundHandler);
app.use(errorHandler);

// ---------- Koneksi MongoDB ----------
mongoose.connect(process.env.DB_URI)
  .then(() => {
    console.log('Terhubung ke MongoDB');

    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Gagal terhubung:', err.message);
    process.exit(1);
  });
