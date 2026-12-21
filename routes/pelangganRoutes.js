
const express = require('express');
const router = express.Router();

const pelangganController = require('../controllers/pelangganController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// Melihat data pelanggan
router.get('/', pelangganController.getAll);
router.get('/:id', pelangganController.getById);

// User dan admin: tambah serta edit pelanggan
router.post(
  '/',
  verifyToken,
  hanyaRole('user', 'admin'),
  pelangganController.create
);

router.put(
  '/:id',
  verifyToken,
  hanyaRole('user', 'admin'),
  pelangganController.update
);

// Admin saja: hapus pelanggan
router.delete(
  '/:id',
  verifyToken,
  hanyaRole('admin'),
  pelangganController.remove
);

module.exports = router;
