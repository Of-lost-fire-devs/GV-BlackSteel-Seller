const express = require('express');

const admin = require('../controllers/admin.controller');
const product = require('../controllers/product.controller');
const inventory = require('../controllers/inventory.controller');
const classification = require('../controllers/classification.controller');
const image = require('../controllers/image.controller');

const { recibirImagen } = require(
    '../middlewares/upload.middleware'
);

const {
    requerirSesion,
    requerirAdmin,
    validarCSRF
} = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(requerirSesion, requerirAdmin);

// Páginas administrativas
router.get('/', admin.dashboard);
router.get('/productos', admin.productos);

// Productos
router.get('/api/productos', product.listar);
router.get('/api/productos/opciones', product.opciones);
router.get('/api/productos/:id', product.detalle);

router.post('/api/productos', validarCSRF, product.crear);
router.put('/api/productos/:id', validarCSRF, product.actualizar);
router.patch('/api/productos/:id/estado', validarCSRF, product.cambiarEstado);

// Compatibilidades
router.post('/api/productos/:id/compatibilidades',
    validarCSRF, product.agregarCompatibilidad);

router.delete('/api/productos/:id/compatibilidades',
    validarCSRF, product.quitarCompatibilidad);

// Inventario
router.get('/api/inventario/estadisticas', inventory.estadisticas);
router.get('/api/inventario/:id', inventory.consultar);
router.post('/api/inventario/:id', validarCSRF, inventory.ajustar);

// Clasificaciones
router.get('/api/clasificaciones/:tipo', classification.listar);
router.post('/api/clasificaciones/:tipo', validarCSRF, classification.crear);
router.put('/api/clasificaciones/:tipo/:id', validarCSRF, classification.actualizar);

// Eliminación definitiva de productos
router.delete('/api/productos/:id',
    validarCSRF, product.eliminar);

// Corrección directa de existencias
router.put('/api/inventario/:id',
    validarCSRF, inventory.establecer);

// Subida de imágenes
router.post('/api/imagenes',
    recibirImagen,
    validarCSRF,
    image.subir
);

module.exports = router;