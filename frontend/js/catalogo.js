document.addEventListener('DOMContentLoaded', () => {

    // =====================================
    // CONFIGURACIÓN DEL CATÁLOGO
    // =====================================

    const pantallaMovil = window.matchMedia('(max-width: 650px)');

    let PRODUCTOS_POR_PAGINA = pantallaMovil.matches ? 10 : 30;
    let paginaActual = 1;
    let totalPaginas = 1;

    // =====================================
    // PRODUCTOS DE MUESTRA
    // =====================================

    const productos = [
        { codigo:'FR-001', nombre:'Pastillas de freno delanteras', marca:'Bosch', categoria:'frenos', tipo:'auto', vehiculoMarca:'toyota', modelo:'corolla', desde:2015, hasta:2022, precio:25000, stock:12 },
        { codigo:'FL-002', nombre:'Filtro de aceite', marca:'Mann', categoria:'filtros', tipo:'auto', vehiculoMarca:'volkswagen', modelo:'gol', desde:2010, hasta:2020, precio:12500, stock:10 },
        { codigo:'TR-003', nombre:'Kit de transmisión', marca:'DID', categoria:'transmision', tipo:'moto', vehiculoMarca:'honda', modelo:'wave', desde:2015, hasta:2025, precio:32000, stock:8 },
        { codigo:'MT-004', nombre:'Juego de juntas de motor', marca:'Taranto', categoria:'motor', tipo:'auto', vehiculoMarca:'toyota', modelo:'corolla', desde:2018, hasta:2024, precio:48000, stock:6 },
        { codigo:'SU-005', nombre:'Amortiguador delantero', marca:'Monroe', categoria:'suspension', tipo:'auto', vehiculoMarca:'ford', modelo:'ka', desde:2016, hasta:2021, precio:56000, stock:7 },
        { codigo:'EL-006', nombre:'Bujía de encendido', marca:'NGK', categoria:'electricidad', tipo:'moto', vehiculoMarca:'honda', modelo:'wave', desde:2018, hasta:2025, precio:8500, stock:20 },
        { codigo:'FR-007', nombre:'Disco de freno', marca:'Fremax', categoria:'frenos', tipo:'auto', vehiculoMarca:'volkswagen', modelo:'gol', desde:2014, hasta:2022, precio:39000, stock:9 },
        { codigo:'FL-008', nombre:'Filtro de aire', marca:'Fram', categoria:'filtros', tipo:'moto', vehiculoMarca:'yamaha', modelo:'fz', desde:2017, hasta:2025, precio:14500, stock:15 },
        { codigo:'TR-009', nombre:'Cadena de transmisión', marca:'DID', categoria:'transmision', tipo:'moto', vehiculoMarca:'yamaha', modelo:'fz', desde:2017, hasta:2025, precio:22000, stock:11 },
        { codigo:'MT-010', nombre:'Correa de distribución', marca:'Continental', categoria:'motor', tipo:'auto', vehiculoMarca:'ford', modelo:'ka', desde:2016, hasta:2021, precio:28500, stock:5 },
        { codigo:'FR-011', nombre:'Pastillas de freno traseras', marca:'Bosch', categoria:'frenos', tipo:'auto', vehiculoMarca:'toyota', modelo:'corolla', desde:2015, hasta:2022, precio:23000, stock:8 },
        { codigo:'FL-012', nombre:'Filtro de combustible', marca:'Mann', categoria:'filtros', tipo:'auto', vehiculoMarca:'volkswagen', modelo:'gol', desde:2010, hasta:2020, precio:11000, stock:12 },
        { codigo:'MT-013', nombre:'Pistón de motor', marca:'Taranto', categoria:'motor', tipo:'moto', vehiculoMarca:'honda', modelo:'wave', desde:2015, hasta:2025, precio:35000, stock:4 },
        { codigo:'SU-014', nombre:'Amortiguador trasero', marca:'Monroe', categoria:'suspension', tipo:'auto', vehiculoMarca:'ford', modelo:'ka', desde:2016, hasta:2021, precio:52000, stock:6 },
        { codigo:'EL-015', nombre:'Batería', marca:'Bosch', categoria:'electricidad', tipo:'auto', vehiculoMarca:'toyota', modelo:'corolla', desde:2015, hasta:2022, precio:78000, stock:5 },
        { codigo:'TR-016', nombre:'Piñón de transmisión', marca:'DID', categoria:'transmision', tipo:'moto', vehiculoMarca:'yamaha', modelo:'fz', desde:2017, hasta:2025, precio:18000, stock:9 },
        { codigo:'FL-017', nombre:'Filtro de habitáculo', marca:'Fram', categoria:'filtros', tipo:'auto', vehiculoMarca:'ford', modelo:'ka', desde:2016, hasta:2021, precio:13500, stock:10 },
        { codigo:'FR-018', nombre:'Disco de freno trasero', marca:'Fremax', categoria:'frenos', tipo:'auto', vehiculoMarca:'toyota', modelo:'corolla', desde:2018, hasta:2024, precio:42000, stock:7 },
        { codigo:'EL-019', nombre:'Regulador de voltaje', marca:'NGK', categoria:'electricidad', tipo:'moto', vehiculoMarca:'honda', modelo:'wave', desde:2018, hasta:2025, precio:19500, stock:6 },
        { codigo:'MT-020', nombre:'Árbol de levas', marca:'Taranto', categoria:'motor', tipo:'auto', vehiculoMarca:'volkswagen', modelo:'gol', desde:2014, hasta:2022, precio:68000, stock:3 },
        { codigo:'SU-021', nombre:'Bujes de suspensión', marca:'Monroe', categoria:'suspension', tipo:'auto', vehiculoMarca:'toyota', modelo:'corolla', desde:2015, hasta:2022, precio:16500, stock:12 },
        { codigo:'TR-022', nombre:'Corona de transmisión', marca:'DID', categoria:'transmision', tipo:'moto', vehiculoMarca:'honda', modelo:'wave', desde:2015, hasta:2025, precio:21000, stock:8 },
        { codigo:'FL-023', nombre:'Filtro de aceite para moto', marca:'Fram', categoria:'filtros', tipo:'moto', vehiculoMarca:'yamaha', modelo:'fz', desde:2017, hasta:2025, precio:9500, stock:14 },
        { codigo:'EL-024', nombre:'Bobina de encendido', marca:'NGK', categoria:'electricidad', tipo:'auto', vehiculoMarca:'ford', modelo:'ka', desde:2016, hasta:2021, precio:31000, stock:5 },
        { codigo:'MT-025', nombre:'Juego de aros de pistón', marca:'Taranto', categoria:'motor', tipo:'moto', vehiculoMarca:'honda', modelo:'wave', desde:2015, hasta:2025, precio:27000, stock:7 },
        { codigo:'FR-026', nombre:'Líquido de frenos', marca:'Bosch', categoria:'frenos', tipo:'auto', vehiculoMarca:'volkswagen', modelo:'gol', desde:2010, hasta:2020, precio:9000, stock:20 },
        { codigo:'SU-027', nombre:'Resorte de suspensión', marca:'Monroe', categoria:'suspension', tipo:'auto', vehiculoMarca:'ford', modelo:'ka', desde:2016, hasta:2021, precio:29500, stock:6 },
        { codigo:'TR-028', nombre:'Cable de embrague', marca:'DID', categoria:'transmision', tipo:'moto', vehiculoMarca:'yamaha', modelo:'fz', desde:2017, hasta:2025, precio:12500, stock:10 },
        { codigo:'EL-029', nombre:'Faro delantero', marca:'NGK', categoria:'electricidad', tipo:'moto', vehiculoMarca:'honda', modelo:'wave', desde:2018, hasta:2025, precio:38000, stock:4 },
        { codigo:'MT-030', nombre:'Bomba de aceite', marca:'Taranto', categoria:'motor', tipo:'auto', vehiculoMarca:'toyota', modelo:'corolla', desde:2018, hasta:2024, precio:44000, stock:5 },
        { codigo:'EL-031', nombre:'Alternador', marca:'Bosch', categoria:'electricidad', tipo:'auto', vehiculoMarca:'toyota', modelo:'corolla', desde:2015, hasta:2022, precio:145000, stock:4 }
    ];

    // =====================================
    // ELEMENTOS HTML
    // =====================================

    const productosPorCodigo = new Map(
        productos.map(p => [p.codigo, p])
    );

    const lista = document.getElementById('listaProductos');
    const busqueda = document.getElementById('busquedaGeneral');
    const tipo = document.getElementById('tipoVehiculo');
    const marca = document.getElementById('marcaVehiculo');
    const modelo = document.getElementById('modeloVehiculo');
    const anio = document.getElementById('anioVehiculo');
    const categoria = document.getElementById('categoriaProducto');

    const contador = document.getElementById('contadorProductos');
    const sinResultados = document.getElementById('sinResultados');
    const limpiar = document.getElementById('limpiarFiltros');

    const contadorSeleccion = document.getElementById('contadorSeleccion');
    const contadorSeleccionInferior = document.getElementById('contadorSeleccionInferior');
    const irPresupuesto = document.getElementById('irPresupuesto');

    const resumenSuperior = document.querySelector('.mi-seleccion');
    const resumenPresupuesto = document.querySelector('.catalogo-presupuesto');

    const paginacion = document.getElementById('catalogoPaginacion');
    const informacionPagina = document.getElementById('informacionPagina');
    const controlesPaginacion = document.getElementById('controlesPaginacion');
    const resultadosCatalogo = document.getElementById('resultadosCatalogo');

    const modal = document.getElementById('productoModal');
    const cerrarModal = document.getElementById('cerrarModal');
    const agregarModal = document.getElementById('agregarDesdeModal');

    if (
        !lista || !busqueda || !tipo || !marca || !modelo ||
        !anio || !categoria || !contador || !sinResultados ||
        !limpiar || !contadorSeleccion || !irPresupuesto ||
        !modal || !cerrarModal || !agregarModal ||
        !contadorSeleccionInferior || !paginacion ||
        !informacionPagina || !controlesPaginacion ||
        !resumenSuperior || !resumenPresupuesto ||
        !resultadosCatalogo
    ) {
        console.error('Faltan elementos HTML necesarios del catálogo.');
        return;
    }

    // =====================================
    // SELECCIÓN Y ALMACENAMIENTO
    // =====================================

    let seleccion = [];
    let productoActual = null;

    try {
        seleccion = JSON.parse(
            localStorage.getItem('presupuesto')
        ) || [];

        if (!Array.isArray(seleccion)) {
            seleccion = [];
        }

    } catch {
        seleccion = [];
    }

    const cantidades = new Map();

    productos.forEach(producto => {
        const seleccionado = seleccion.find(
            item => item.codigo === producto.codigo
        );

        cantidades.set(
            producto.codigo,
            normalizarCantidad(
                seleccionado ? seleccionado.cantidad : 1,
                producto.stock
            )
        );
    });

    function guardarSeleccion() {
        localStorage.setItem(
            'presupuesto',
            JSON.stringify(seleccion)
        );
    }

    function estaSeleccionado(codigo) {
        return seleccion.some(item => item.codigo === codigo);
    }

    // =====================================
    // FORMATO DE PRECIOS
    // =====================================

    const formateadorPrecio = new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 0
    });

    function formatoPrecio(precio) {
        return formateadorPrecio.format(precio);
    }

    // =====================================
    // CONTROL DE CANTIDADES
    // =====================================

    function normalizarCantidad(cantidad, stock) {
        cantidad = Number(cantidad);

        if (!Number.isInteger(cantidad)) {
            cantidad = 1;
        }

        return Math.min(stock, Math.max(1, cantidad));
    }

    function actualizarCantidad(tarjeta, producto, cantidad) {

        cantidad = normalizarCantidad(cantidad, producto.stock);

        const campo = tarjeta.querySelector('.cantidad-producto');
        const botonMenos = tarjeta.querySelector('.cantidad-menos');
        const botonMas = tarjeta.querySelector('.cantidad-mas');

        campo.value = cantidad;
        botonMenos.disabled = cantidad <= 1;
        botonMas.disabled = cantidad >= producto.stock;

        cantidades.set(producto.codigo, cantidad);

        const seleccionado = seleccion.find(
            item => item.codigo === producto.codigo
        );

        if (seleccionado && seleccionado.cantidad !== cantidad) {
            seleccionado.cantidad = cantidad;
            guardarSeleccion();
            actualizarSeleccion();
        }

        return cantidad;
    }

    // =====================================
    // CREAR TARJETAS DE PRODUCTOS
    // =====================================

    function crearTarjeta(producto) {

        const tarjeta = document.createElement('article');

        tarjeta.className = 'producto-card';
        tarjeta.dataset.codigo = producto.codigo;

        const seleccionado = estaSeleccionado(producto.codigo);
        const cantidad = cantidades.get(producto.codigo) || 1;

        const rutaImagen = producto.imagen ||
            `/imgs/productos/${producto.codigo}.jpg`;

        tarjeta.classList.toggle(
            'producto-seleccionado',
            seleccionado
        );

        tarjeta.innerHTML = `
            <div class="producto-imagen">

                <span class="producto-indicador-seleccion"
                    ${seleccionado ? '' : 'hidden'}>
                    &#10003; SELECCIONADO
                </span>

                <img
                    src="${rutaImagen}"
                    alt="${producto.nombre}"
                    loading="lazy"
                >

                <span class="imagen-fallback">
                    Imagen no disponible
                </span>

            </div>

            <div class="producto-info">

                <span class="producto-categoria">
                    ${producto.categoria}
                </span>

                <h3>${producto.nombre}</h3>

                <p>Código: ${producto.codigo}</p>
                <p>Marca: ${producto.marca}</p>

                <p class="producto-precio">
                    ${formatoPrecio(producto.precio)}
                </p>

                <button type="button" class="producto-button">
                    Ver producto
                </button>

                <div class="cantidad-seleccion">

                    <label for="cantidad-${producto.codigo}">
                        Cantidad:
                    </label>

                    <div class="cantidad-control">

                        <button
                            type="button"
                            class="cantidad-btn cantidad-menos"
                            aria-label="Disminuir cantidad"
                            ${cantidad <= 1 ? 'disabled' : ''}
                        >
                            &minus;
                        </button>

                        <input
                            type="number"
                            id="cantidad-${producto.codigo}"
                            class="cantidad-producto"
                            value="${cantidad}"
                            min="1"
                            max="${producto.stock}"
                            readonly
                        >

                        <button
                            type="button"
                            class="cantidad-btn cantidad-mas"
                            aria-label="Aumentar cantidad"
                            ${cantidad >= producto.stock ? 'disabled' : ''}
                        >
                            +
                        </button>

                    </div>

                </div>

                <button
                    type="button"
                    class="seleccionar-producto ${seleccionado ? 'seleccionado' : ''}"
                    aria-pressed="${seleccionado}"
                >
                    ${seleccionado
                        ? 'Quitar de mi selección'
                        : 'Agregar a mi selección'}
                </button>

            </div>
        `;

        // CONTROL DE IMÁGENES

        const imagen = tarjeta.querySelector('.producto-imagen img');
        const imagenFallback = tarjeta.querySelector('.imagen-fallback');

        function imagenCargada() {
            imagen.hidden = false;
            imagenFallback.hidden = true;
        }

        function imagenNoDisponible() {
            imagen.hidden = true;
            imagenFallback.hidden = false;
        }

        imagen.addEventListener('load', imagenCargada);
        imagen.addEventListener('error', imagenNoDisponible);

        if (imagen.complete) {
            if (imagen.naturalWidth > 0) {
                imagenCargada();
            } else {
                imagenNoDisponible();
            }
        }

        return tarjeta;
    }

    // =====================================
    // RESUMEN DE SELECCIÓN
    // =====================================

    function actualizarSeleccion() {

        const unidades = seleccion.reduce(
            (total, item) => total + Number(item.cantidad || 1),
            0
        );

        const totalProductos = seleccion.length;
        const haySeleccion = totalProductos > 0;

        const textoUnidades = unidades === 1
            ? 'unidad'
            : 'unidades';

        const textoProductos = totalProductos === 1
            ? 'producto'
            : 'productos';

        const resumen =
            `${unidades} ${textoUnidades} de ${totalProductos} ${textoProductos}`;

        contadorSeleccion.textContent = haySeleccion
            ? resumen
            : '0 productos seleccionados';

        contadorSeleccionInferior.textContent = haySeleccion
            ? `${resumen} en tu selección.`
            : 'Todavía no seleccionaste productos.';

        irPresupuesto.disabled = !haySeleccion;

        resumenSuperior.classList.toggle(
            'seleccion-activa',
            haySeleccion
        );

        resumenPresupuesto.classList.toggle(
            'presupuesto-activo',
            haySeleccion
        );

        if (productoActual) {

            const seleccionado = estaSeleccionado(productoActual.codigo);

            agregarModal.textContent = seleccionado
                ? 'Quitar de mi selección'
                : 'Agregar a mi selección';

            agregarModal.classList.toggle(
                'seleccionado',
                seleccionado
            );
        }
    }

    // =====================================
    // AGREGAR O QUITAR PRODUCTOS
    // =====================================

    function cambiarSeleccion(producto, cantidad) {

        const indice = seleccion.findIndex(
            item => item.codigo === producto.codigo
        );

        if (indice >= 0) {

            seleccion.splice(indice, 1);

        } else {

            cantidad = normalizarCantidad(cantidad, producto.stock);

            cantidades.set(producto.codigo, cantidad);

            seleccion.push({
    codigo: producto.codigo,
    nombre: producto.nombre,
    marca: producto.marca,
    precio: formatoPrecio(producto.precio),
    cantidad: cantidad,

    stock: producto.stock,

    imagen: producto.imagen ||
        `/imgs/productos/${producto.codigo}.jpg`,

    descripcion: producto.descripcion ||
        `Repuesto de ${producto.categoria}. Coincidencia por modelo y año: ${producto.vehiculoMarca} ${producto.modelo}, años ${producto.desde} a ${producto.hasta}. Compatibilidad a confirmar por el comercio.`
});

            // Los seleccionados aparecen primero.
            paginaActual = 1;
        }

        guardarSeleccion();
        actualizarSeleccion();
        renderizarCatalogo();
    }

    // =====================================
    // FILTRADO Y ORDENAMIENTO
    // =====================================

    function obtenerProductosFiltrados() {

        const texto = busqueda.value.trim().toLowerCase();

        const filtrados = productos.filter(p => {

            const coincideTexto = [
                p.nombre,
                p.codigo,
                p.marca
            ].some(valor =>
                valor.toLowerCase().includes(texto)
            );

            const coincideTipo =
                !tipo.value || p.tipo === tipo.value;

            const coincideMarca =
                !marca.value || p.vehiculoMarca === marca.value;

            const coincideModelo =
                !modelo.value || p.modelo === modelo.value;

            const coincideAnio =
                !anio.value ||
                (
                    Number(anio.value) >= p.desde &&
                    Number(anio.value) <= p.hasta
                );

            const coincideCategoria =
                !categoria.value || p.categoria === categoria.value;

            return (
                coincideTexto &&
                coincideTipo &&
                coincideMarca &&
                coincideModelo &&
                coincideAnio &&
                coincideCategoria
            );
        });

        // PRODUCTOS SELECCIONADOS PRIMERO

        const prioridad = new Map(
            seleccion.map((item, indice) => [item.codigo, indice])
        );

        filtrados.sort((a, b) =>
            (prioridad.get(b.codigo) ?? -1) -
            (prioridad.get(a.codigo) ?? -1)
        );

        return filtrados;
    }

    // =====================================
    // RENDERIZAR CATÁLOGO
    // =====================================

    function renderizarCatalogo() {

        const filtrados = obtenerProductosFiltrados();
        const total = filtrados.length;

        totalPaginas = Math.max(
            1,
            Math.ceil(total / PRODUCTOS_POR_PAGINA)
        );

        paginaActual = Math.max(
            1,
            Math.min(paginaActual, totalPaginas)
        );

        const inicio = (paginaActual - 1) * PRODUCTOS_POR_PAGINA;
        const fin = inicio + PRODUCTOS_POR_PAGINA;

        const productosPagina = filtrados.slice(inicio, fin);

        lista.innerHTML = '';

        const fragmento = document.createDocumentFragment();

        productosPagina.forEach(producto => {
            fragmento.appendChild(crearTarjeta(producto));
        });

        lista.appendChild(fragmento);

        contador.textContent =
            `Se encontraron ${total} de ${productos.length} productos.`;

        sinResultados.hidden = total !== 0;

        renderizarPaginacion(total);
    }

    // =====================================
    // BOTONES DE PAGINACIÓN
    // =====================================

    function crearBotonPagina(
        texto,
        pagina,
        deshabilitado = false,
        activo = false,
        etiqueta = ''
    ) {

        const boton = document.createElement('button');

        boton.type = 'button';
        boton.className = 'pagina-button';
        boton.textContent = texto;
        boton.dataset.pagina = pagina;
        boton.disabled = deshabilitado;

        if (etiqueta) {
            boton.setAttribute('aria-label', etiqueta);
        }

        if (activo) {
            boton.classList.add('pagina-activa');
            boton.setAttribute('aria-current', 'page');
        }

        return boton;
    }

    // =====================================
    // RENDERIZAR PAGINACIÓN
    // =====================================

    function renderizarPaginacion(total) {

        controlesPaginacion.innerHTML = '';

        if (total === 0) {
            paginacion.hidden = true;
            informacionPagina.textContent = '';
            return;
        }

        paginacion.hidden = false;

        const desde =
            (paginaActual - 1) * PRODUCTOS_POR_PAGINA + 1;

        const hasta = Math.min(
            paginaActual * PRODUCTOS_POR_PAGINA,
            total
        );

        informacionPagina.textContent =
            `Mostrando ${desde}–${hasta} de ${total} productos`;

        // BOTÓN ANTERIOR

        controlesPaginacion.appendChild(
            crearBotonPagina(
                '‹',
                paginaActual - 1,
                paginaActual === 1,
                false,
                'Página anterior'
            )
        );

        // BOTONES NUMÉRICOS

        for (let pagina = 1; pagina <= totalPaginas; pagina++) {

            controlesPaginacion.appendChild(
                crearBotonPagina(
                    pagina,
                    pagina,
                    false,
                    pagina === paginaActual,
                    `Página ${pagina}`
                )
            );
        }

        // BOTÓN SIGUIENTE

        controlesPaginacion.appendChild(
            crearBotonPagina(
                '›',
                paginaActual + 1,
                paginaActual === totalPaginas,
                false,
                'Página siguiente'
            )
        );
    }

    // =====================================
    // CAMBIAR DE PÁGINA
    // =====================================

    controlesPaginacion.addEventListener('click', evento => {

        const boton = evento.target.closest('.pagina-button');

        if (!boton || boton.disabled) return;

        const nuevaPagina = Number(boton.dataset.pagina);

        if (
            !Number.isInteger(nuevaPagina) ||
            nuevaPagina < 1 ||
            nuevaPagina > totalPaginas ||
            nuevaPagina === paginaActual
        ) {
            return;
        }

        paginaActual = nuevaPagina;

        renderizarCatalogo();

        resultadosCatalogo.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });

    // =====================================
    // FILTROS DEL CATÁLOGO
    // =====================================

    function filtrarProductos() {
        paginaActual = 1;
        renderizarCatalogo();
    }

    function actualizarMarcas() {

        marca.innerHTML = '<option value="">Todas</option>';
        modelo.innerHTML = '<option value="">Todos</option>';

        if (tipo.value) {

            const marcas = [...new Set(
                productos
                    .filter(p => p.tipo === tipo.value)
                    .map(p => p.vehiculoMarca)
            )];

            marcas.forEach(nombre => {

                marca.add(new Option(
                    nombre.charAt(0).toUpperCase() + nombre.slice(1),
                    nombre
                ));
            });
        }

        filtrarProductos();
    }

    function actualizarModelos() {

        modelo.innerHTML = '<option value="">Todos</option>';

        if (tipo.value && marca.value) {

            const modelos = [...new Set(
                productos
                    .filter(p =>
                        p.tipo === tipo.value &&
                        p.vehiculoMarca === marca.value
                    )
                    .map(p => p.modelo)
            )];

            modelos.forEach(nombre => {

                modelo.add(new Option(
                    nombre.charAt(0).toUpperCase() + nombre.slice(1),
                    nombre
                ));
            });
        }

        filtrarProductos();
    }

    // EVENTOS DE FILTROS

    busqueda.addEventListener('input', filtrarProductos);
    tipo.addEventListener('change', actualizarMarcas);
    marca.addEventListener('change', actualizarModelos);
    modelo.addEventListener('change', filtrarProductos);
    anio.addEventListener('input', filtrarProductos);
    categoria.addEventListener('change', filtrarProductos);

    limpiar.addEventListener('click', () => {

        busqueda.value = '';
        tipo.value = '';
        marca.value = '';
        modelo.value = '';
        anio.value = '';
        categoria.value = '';

        actualizarMarcas();
    });

    // =====================================
    // EVENTOS DE LAS TARJETAS
    // =====================================

    lista.addEventListener('click', evento => {

        const tarjeta = evento.target.closest('.producto-card');

        if (!tarjeta) return;

        const producto = productosPorCodigo.get(tarjeta.dataset.codigo);

        if (!producto) return;

        const campo = tarjeta.querySelector('.cantidad-producto');

        // DISMINUIR CANTIDAD

        if (evento.target.closest('.cantidad-menos')) {

            actualizarCantidad(
                tarjeta,
                producto,
                Number(campo.value) - 1
            );

            return;
        }

        // AUMENTAR CANTIDAD

        if (evento.target.closest('.cantidad-mas')) {

            actualizarCantidad(
                tarjeta,
                producto,
                Number(campo.value) + 1
            );

            return;
        }

        // VER DETALLES

        if (evento.target.closest('.producto-button')) {

            productoActual = producto;

            document.getElementById('modalNombre').textContent =
                producto.nombre;

            document.getElementById('modalCategoria').textContent =
                producto.categoria;

            document.getElementById('modalCodigo').textContent =
                `Código: ${producto.codigo}`;

            document.getElementById('modalMarca').textContent =
                `Marca: ${producto.marca}`;

            document.getElementById('modalDescripcion').textContent =
                `Repuesto de la categoría ${producto.categoria}.`;

            document.getElementById('modalCompatibilidad').textContent =
                `Coincidencia por modelo y año: ${producto.vehiculoMarca} ${producto.modelo}, años ${producto.desde} a ${producto.hasta}. Compatibilidad a confirmar por el comercio.`;

            document.getElementById('modalStock').textContent =
                `Stock de muestra: ${producto.stock} unidades.`;

            document.getElementById('modalPrecio').textContent =
                formatoPrecio(producto.precio);

            modal.hidden = false;

            actualizarSeleccion();

            return;
        }

        // AGREGAR O QUITAR DE LA SELECCIÓN

        if (evento.target.closest('.seleccionar-producto')) {

            const cantidad = normalizarCantidad(
                campo.value,
                producto.stock
            );

            cambiarSeleccion(producto, cantidad);
        }
    });

    // =====================================
    // VENTANA DE DETALLES
    // =====================================

    agregarModal.addEventListener('click', () => {

        if (!productoActual) return;

        const cantidad = cantidades.get(productoActual.codigo) || 1;

        cambiarSeleccion(productoActual, cantidad);
    });

    cerrarModal.addEventListener('click', () => {
        modal.hidden = true;
    });

    modal.addEventListener('click', evento => {

        if (evento.target === modal) {
            modal.hidden = true;
        }
    });

    document.addEventListener('keydown', evento => {

        if (evento.key === 'Escape') {
            modal.hidden = true;
        }
    });

    // =====================================
    // SOLICITAR PRESUPUESTO
    // =====================================

    irPresupuesto.addEventListener('click', () => {

        if (seleccion.length > 0) {
            window.location.href = '/presupuesto';
        }
    });

    // =====================================
    // PAGINACIÓN RESPONSIVE
    // =====================================

    pantallaMovil.addEventListener('change', evento => {

        PRODUCTOS_POR_PAGINA = evento.matches ? 10 : 30;

        paginaActual = 1;

        renderizarCatalogo();
    });

    // =====================================
    // INICIALIZACIÓN DEL CATÁLOGO
    // =====================================

    actualizarSeleccion();
    renderizarCatalogo();

});