const router = require('express').Router();
const pages = require('../controllers/page.controller');

router.get('/', pages.inicio);
router.get('/catalogo', pages.catalogo);
router.get('/presupuesto', pages.presupuesto);
router.get('/contacto', pages.contacto);
router.get('/servicios', pages.servicios);

module.exports = router;