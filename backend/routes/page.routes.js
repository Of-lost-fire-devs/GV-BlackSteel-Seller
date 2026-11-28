const express = require('express');
const router = express.Router();

const pageController = require('../controllers/page.controller');

// Rutas de navegación
router.get('/', pageController.inicio);
router.get('/catalogo', pageController.catalogo);
router.get('/presupuesto', pageController.presupuesto);
router.get('/contacto', pageController.contacto);
router.get('/login', pageController.login);
router.get('/servicios', pageController.servicios);

module.exports = router;