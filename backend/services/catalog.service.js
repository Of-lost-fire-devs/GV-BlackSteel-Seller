const Product = require('../models/product.model');

const listar = async () => {
    const productos = await Product.listarCatalogo();

    return productos.map(producto => ({
        codigo: producto.codigo,
        nombre: producto.nombre,
        descripcion: producto.descripcion || '',
        categoria: producto.categoria,
        marca: producto.marca,
        precio: Number(producto.precio),
        stock: Number(producto.stock),
        imagen: producto.imagen || null,
        compatibilidades: producto.compatibilidades
    }));
};

module.exports = { listar };