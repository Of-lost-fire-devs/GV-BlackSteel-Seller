const express = require('express');
const catalog = require('../controllers/catalog.controller');

const router = express.Router();

router.get('/', catalog.listar);

module.exports = router;