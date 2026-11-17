const express = require('express');
const router = express.Router();
const fakultasController = require('../controllers/fakultasController');
const cekApiKey = require('../middlewares/cekApiKey');
const hanyaRole = require('../middlewares/hanyaRole');

router.get('/', fakultasController.getAll);
router.get('/:id', fakultasController.getById);
router.post('/', cekApiKey, fakultasController.create);

module.exports = router;