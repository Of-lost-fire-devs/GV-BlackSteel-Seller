
// ==========================================
// ELEMENTOS DEL CATÁLOGO
// ==========================================

const busquedaGeneral = document.getElementById('busquedaGeneral');
const tipoVehiculo = document.getElementById('tipoVehiculo');
const marcaVehiculo = document.getElementById('marcaVehiculo');
const modeloVehiculo = document.getElementById('modeloVehiculo');
const anioVehiculo = document.getElementById('anioVehiculo');
const categoriaProducto = document.getElementById('categoriaProducto');

const productos = document.querySelectorAll('.producto-card');
const contadorProductos = document.getElementById('contadorProductos');
const sinResultados = document.getElementById('sinResultados');
const limpiarFiltros = document.getElementById('limpiarFiltros');

// ==========================================
// MARCAS Y MODELOS DISPONIBLES
// ==========================================

const vehiculosDisponibles = {
    auto: {
        toyota: ['corolla'],
        volkswagen: ['gol']
    },
    moto: {
        honda: ['wave']
    }
};

// ==========================================
// ACTUALIZAR MARCAS
// ==========================================

function actualizarMarcas() {
    const tipo = tipoVehiculo.value;

    marcaVehiculo.innerHTML = '<option value="">Todas</option>';
    modeloVehiculo.innerHTML = '<option value="">Todos</option>';

    if (!tipo) {
        filtrarProductos();
        return;
    }

    const marcas = vehiculosDisponibles[tipo];

    Object.keys(marcas).forEach(marca => {
        const opcion = document.createElement('option');

        opcion.value = marca;
        opcion.textContent =
            marca.charAt(0).toUpperCase() + marca.slice(1);

        marcaVehiculo.appendChild(opcion);
    });

    filtrarProductos();
}

// ==========================================
// ACTUALIZAR MODELOS
// ==========================================

function actualizarModelos() {
    const tipo = tipoVehiculo.value;
    const marca = marcaVehiculo.value;

    modeloVehiculo.innerHTML = '<option value="">Todos</option>';

    if (!tipo || !marca) {
        filtrarProductos();
        return;
    }

    const modelos = vehiculosDisponibles[tipo][marca];

    modelos.forEach(modelo => {
        const opcion = document.createElement('option');

        opcion.value = modelo;
        opcion.textContent =
            modelo.charAt(0).toUpperCase() + modelo.slice(1);

        modeloVehiculo.appendChild(opcion);
    });

    filtrarProductos();
}

// ==========================================
// FILTRAR PRODUCTOS
// ==========================================

function filtrarProductos() {
    const texto = busquedaGeneral.value.trim().toLowerCase();
    const tipo = tipoVehiculo.value;
    const marca = marcaVehiculo.value;
    const modelo = modeloVehiculo.value;
    const anio = anioVehiculo.value;
    const categoria = categoriaProducto.value;

    let cantidadVisibles = 0;

    productos.forEach(producto => {
        const nombre = producto.dataset.nombre;
        const codigo = producto.dataset.codigo.toLowerCase();
        const marcaProducto = producto.dataset.marca.toLowerCase();

        const coincideTexto =
            nombre.includes(texto) ||
            codigo.includes(texto) ||
            marcaProducto.includes(texto);

        const coincideTipo =
            !tipo || producto.dataset.tipo === tipo;

        const coincideMarca =
            !marca || producto.dataset.vehiculoMarca === marca;

        const coincideModelo =
            !modelo || producto.dataset.modelo === modelo;

        const anioDesde = Number(producto.dataset.anioDesde);
        const anioHasta = Number(producto.dataset.anioHasta);
        const anioBuscado = Number(anio);

        const coincideAnio =
            !anio || (anioBuscado >= anioDesde && anioBuscado <= anioHasta);

        const coincideCategoria =
            !categoria || producto.dataset.categoria === categoria;

        const mostrar =
            coincideTexto &&
            coincideTipo &&
            coincideMarca &&
            coincideModelo &&
            coincideAnio &&
            coincideCategoria;

        producto.hidden = !mostrar;

        if (mostrar) {
            cantidadVisibles++;
        }
    });

    contadorProductos.textContent =
        `Se encontraron ${cantidadVisibles} producto(s).`;

    sinResultados.hidden = cantidadVisibles !== 0;
}

// ==========================================
// CONECTORES DE EVENTOS
// ==========================================

busquedaGeneral.addEventListener('input', filtrarProductos);

tipoVehiculo.addEventListener('change', actualizarMarcas);

marcaVehiculo.addEventListener('change', actualizarModelos);

modeloVehiculo.addEventListener('change', filtrarProductos);

anioVehiculo.addEventListener('input', filtrarProductos);

categoriaProducto.addEventListener('change', filtrarProductos);

// ==========================================
// LIMPIAR FILTROS
// ==========================================

limpiarFiltros.addEventListener('click', () => {
    busquedaGeneral.value = '';
    tipoVehiculo.value = '';
    marcaVehiculo.value = '';
    modeloVehiculo.value = '';
    anioVehiculo.value = '';
    categoriaProducto.value = '';

    actualizarMarcas();
});

// ==========================================
// INICIALIZAR CATÁLOGO
// ==========================================

filtrarProductos();


// ==========================================
// FICHA INDIVIDUAL DEL PRODUCTO
// ==========================================

const productoModal = document.getElementById('productoModal');
const cerrarModal = document.getElementById('cerrarModal');

productos.forEach(producto => {

    const boton = producto.querySelector('.producto-button');

    boton.addEventListener('click', () => {

        const nombre = producto.querySelector('h3').textContent;
        const categoria = producto.querySelector('.producto-categoria').textContent;
        const precio = producto.querySelector('.producto-precio').textContent;

        document.getElementById('modalNombre').textContent = nombre;

        document.getElementById('modalCategoria').textContent = categoria;

        document.getElementById('modalCodigo').textContent =
            `Código: ${producto.dataset.codigo}`;

        document.getElementById('modalMarca').textContent =
            `Marca: ${producto.dataset.marca}`;

        document.getElementById('modalDescripcion').textContent =
            producto.dataset.descripcion;

        document.getElementById('modalCompatibilidad').textContent =
            `Compatible con: ${producto.dataset.vehiculoMarca} ${producto.dataset.modelo}, años ${producto.dataset.anioDesde} a ${producto.dataset.anioHasta}`;

        document.getElementById('modalStock').textContent =
            `Stock disponible: ${producto.dataset.stock} unidades`;

        document.getElementById('modalPrecio').textContent = precio;

        productoModal.hidden = false;
    });

});

// Cerrar ventana
cerrarModal.addEventListener('click', () => {
    productoModal.hidden = true;
});

// Cerrar al hacer clic fuera de la ficha
productoModal.addEventListener('click', (evento) => {
    if (evento.target === productoModal) {
        productoModal.hidden = true;
    }
});

// Cerrar con Escape
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
        productoModal.hidden = true;
    }
});