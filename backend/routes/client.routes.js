const express = require('express');
const client = require('../controllers/client.controller');

const {
    requerirSesion,
    requerirCliente
} = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(requerirSesion, requerirCliente);

router.get('/', client.dashboard);

module.exports = router;