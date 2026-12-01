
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

// Elementos de selección
const contadorSeleccion = document.getElementById('contadorSeleccion');
const irPresupuesto = document.getElementById('irPresupuesto');
const agregarDesdeModal = document.getElementById('agregarDesdeModal');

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
// SELECCIÓN DE PRODUCTOS
// ==========================================

// Recuperar los productos guardados
let seleccion = [];

try {
    seleccion = JSON.parse(localStorage.getItem('presupuesto')) || [];
} catch (error) {
    seleccion = [];
}

// Guardar selección
function guardarSeleccion() {
    localStorage.setItem('presupuesto', JSON.stringify(seleccion));
}

function obtenerDatosProducto(producto) {

    const campoCantidad = producto.querySelector('.cantidad-producto');

    let cantidad = Number(campoCantidad.value);

    if (!Number.isInteger(cantidad) || cantidad < 1) {
        cantidad = 1;
        campoCantidad.value = 1;
    }

    return {
        codigo: producto.dataset.codigo,
        nombre: producto.dataset.nombre,
        marca: producto.dataset.marca,
        precio: producto.querySelector('.producto-precio').textContent,
        cantidad: cantidad
    };
}

// Comprobar si un producto está seleccionado
function estaSeleccionado(codigo) {
    return seleccion.some(item => item.codigo === codigo);
}

// Actualizar botones y contador
function actualizarSeleccion() {

    contadorSeleccion.textContent =
        seleccion.length === 1
            ? '1 producto seleccionado'
            : `${seleccion.length} productos seleccionados`;

    irPresupuesto.disabled = seleccion.length === 0;

    // Actualizar botones de cada tarjeta
    productos.forEach(producto => {

        const boton = producto.querySelector('.seleccionar-producto');

        const seleccionado = estaSeleccionado(producto.dataset.codigo);

        boton.textContent = seleccionado
            ? 'Quitar de mi selección'
            : '+ Agregar a mi selección';

        boton.classList.toggle('seleccionado', seleccionado);
    });

    // Actualizar botón de la ventana del producto
    if (productoSeleccionado && agregarDesdeModal) {

        const seleccionado = estaSeleccionado(
            productoSeleccionado.dataset.codigo
        );

        agregarDesdeModal.textContent = seleccionado
            ? 'Quitar de mi selección'
            : '+ Agregar a mi selección';

        agregarDesdeModal.classList.toggle('seleccionado', seleccionado);
    }
}

// Agregar o quitar un producto
function cambiarSeleccion(producto) {

    const datosProducto = obtenerDatosProducto(producto);

    const indice = seleccion.findIndex(
        item => item.codigo === datosProducto.codigo
    );

    if (indice !== -1) {
        seleccion.splice(indice, 1);
    } else {
        seleccion.push(datosProducto);
    }

    guardarSeleccion();
    actualizarSeleccion();
}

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

        const nombre = producto.dataset.nombre.toLowerCase();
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

let productoSeleccionado = null;

productos.forEach(producto => {

    // Botón Ver producto
    const botonVer = producto.querySelector('.producto-button');

    botonVer.addEventListener('click', () => {

        productoSeleccionado = producto;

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
            producto.dataset.descripcion || 'Sin descripción disponible.';

        document.getElementById('modalCompatibilidad').textContent =
            `Compatible con: ${producto.dataset.vehiculoMarca} ${producto.dataset.modelo}, años ${producto.dataset.anioDesde} a ${producto.dataset.anioHasta}`;

        document.getElementById('modalStock').textContent =
            `Stock disponible: ${producto.dataset.stock || 'No informado'} unidades`;

        document.getElementById('modalPrecio').textContent = precio;

        productoModal.hidden = false;

        actualizarSeleccion();
    });

    const botonSeleccionar = producto.querySelector('.seleccionar-producto');
const campoCantidad = producto.querySelector('.cantidad-producto');

// Agregar o quitar producto
botonSeleccionar.addEventListener('click', () => {
    cambiarSeleccion(producto);
});

// Actualizar cantidad si el producto ya está seleccionado
campoCantidad.addEventListener('change', () => {

    let cantidad = Number(campoCantidad.value);

    if (!Number.isInteger(cantidad) || cantidad < 1) {
        cantidad = 1;
        campoCantidad.value = 1;
    }

    const productoGuardado = seleccion.find(
        item => item.codigo === producto.dataset.codigo
    );

    if (productoGuardado) {
        productoGuardado.cantidad = cantidad;
        guardarSeleccion();
    }
});
});

// ==========================================
// AGREGAR O QUITAR DESDE LA VENTANA
// ==========================================

agregarDesdeModal.addEventListener('click', () => {

    if (!productoSeleccionado) return;

    cambiarSeleccion(productoSeleccionado);
});

// ==========================================
// CERRAR VENTANA
// ==========================================

cerrarModal.addEventListener('click', () => {
    productoModal.hidden = true;
});

productoModal.addEventListener('click', evento => {

    if (evento.target === productoModal) {
        productoModal.hidden = true;
    }
});

document.addEventListener('keydown', evento => {

    if (evento.key === 'Escape') {
        productoModal.hidden = true;
    }
});

// ==========================================
// SOLICITAR PRESUPUESTO
// ==========================================

irPresupuesto.addEventListener('click', () => {

    if (seleccion.length === 0) return;

    guardarSeleccion();

    window.location.href = '/presupuesto';
});

// ==========================================
// INICIAR SELECCIÓN
// ==========================================

actualizarSeleccion();
