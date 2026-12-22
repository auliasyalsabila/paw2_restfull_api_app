
const express = require('express');
const router = express.Router();

const pesananGalonController = require('../controllers/pesananGalonController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// Admin dan pelanggan yang sudah login bisa melihat pesanan
router.get(
  '/',
  verifyToken,
  hanyaRole('user', 'admin'),
  pesananGalonController.getAll
);

router.get(
  '/:id',
  verifyToken,
  hanyaRole('user', 'admin'),
  pesananGalonController.getById
);

// Admin dan pelanggan bisa menambahkan pesanan
router.post(
  '/',
  verifyToken,
  hanyaRole('user', 'admin'),
  pesananGalonController.create
);

// Admin dan pelanggan bisa mengedit pesanan
router.put(
  '/:id',
  verifyToken,
  hanyaRole('user', 'admin'),
  pesananGalonController.update
);

// Hanya admin yang bisa menghapus pesanan
router.delete(
  '/:id',
  verifyToken,
  hanyaRole('admin'),
  pesananGalonController.remove
);

module.exports = router;
