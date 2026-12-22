
const express = require('express');
const router = express.Router();

const c = require('../controllers/depotController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// Admin dan pelanggan yang sudah login bisa melihat depot
router.get('/', verifyToken, hanyaRole('user', 'admin'), c.getAll);
router.get('/:id', verifyToken, hanyaRole('user', 'admin'), c.getById);

// Hanya admin yang bisa menambah dan mengedit depot
router.post('/', verifyToken, hanyaRole('admin'), c.create);
router.put('/:id', verifyToken, hanyaRole('admin'), c.update);

// Hanya admin yang bisa menghapus depot
router.delete('/:id', verifyToken, hanyaRole('admin'), c.remove);

module.exports = router;
