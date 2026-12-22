
const express = require('express');
const router = express.Router();

const pelangganController = require('../controllers/pelangganController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// Semua akses data pelanggan hanya untuk admin
router.get(
  '/',
  verifyToken,
  hanyaRole('admin'),
  pelangganController.getAll
);

router.get(
  '/:id',
  verifyToken,
  hanyaRole('admin'),
  pelangganController.getById
);

router.post(
  '/',
  verifyToken,
  hanyaRole('admin'),
  pelangganController.create
);

router.put(
  '/:id',
  verifyToken,
  hanyaRole('admin'),
  pelangganController.update
);

router.delete(
  '/:id',
  verifyToken,
  hanyaRole('admin'),
  pelangganController.remove
);

module.exports = router;
