
const express = require('express');
const router = express.Router();

const pesananGalonController = require('../controllers/pesananGalonController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// Publik: melihat data pesanan
router.get('/', pesananGalonController.getAll);
router.get('/:id', pesananGalonController.getById);

// User dan admin: tambah serta edit pesanan
router.post(
  '/',
  verifyToken,
  hanyaRole('user', 'admin'),
  pesananGalonController.create
);

router.put(
  '/:id',
  verifyToken,
  hanyaRole('user', 'admin'),
  pesananGalonController.update
);

// Admin saja: hapus pesanan
router.delete(
  '/:id',
  verifyToken,
  hanyaRole('admin'),
  pesananGalonController.remove
);

module.exports = router;
