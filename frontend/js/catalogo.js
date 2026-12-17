'use strict';

document.addEventListener('DOMContentLoaded', async () => {

    // =====================================
    // CONFIGURACIÓN
    // =====================================

    const $ = id => document.getElementById(id);
    const pantallaMovil = window.matchMedia('(max-width: 650px)');

    let PRODUCTOS_POR_PAGINA = pantallaMovil.matches ? 10 : 30;
    let paginaActual = 1;
    let totalPaginas = 1;

    let productos = [];
    let seleccion = [];
    let productoActual = null;

    const productosPorCodigo = new Map();
    const cantidades = new Map();

    const tiposVehiculos = {
        auto: 'Auto',
        moto: 'Moto',
        camioneta: 'Camioneta',
        camion: 'Camión',
        utilitario: 'Utilitario',
        otro: 'Otro'
    };

    // =====================================
    // ELEMENTOS HTML
    // =====================================

    const lista = $('listaProductos');
    const busqueda = $('busquedaGeneral');
    const tipo = $('tipoVehiculo');
    const marca = $('marcaVehiculo');
    const modelo = $('modeloVehiculo');
    const anio = $('anioVehiculo');
    const categoria = $('categoriaProducto');

    const contador = $('contadorProductos');
    const sinResultados = $('sinResultados');
    const limpiar = $('limpiarFiltros');

    const contadorSeleccion = $('contadorSeleccion');
    const contadorSeleccionInferior = $('contadorSeleccionInferior');
    const irPresupuesto = $('irPresupuesto');

    const resumenSuperior = document.querySelector('.mi-seleccion');
    const resumenPresupuesto = document.querySelector('.catalogo-presupuesto');

    const paginacion = $('catalogoPaginacion');
    const informacionPagina = $('informacionPagina');
    const controlesPaginacion = $('controlesPaginacion');
    const resultadosCatalogo = $('resultadosCatalogo');

    const modal = $('productoModal');
    const cerrarModal = $('cerrarModal');
    const agregarModal = $('agregarDesdeModal');

    if ([
        lista, busqueda, tipo, marca, modelo, anio,
        categoria, contador, sinResultados, limpiar,
        contadorSeleccion, contadorSeleccionInferior,
        irPresupuesto, resumenSuperior, resumenPresupuesto,
        paginacion, informacionPagina, controlesPaginacion,
        resultadosCatalogo, modal, cerrarModal, agregarModal
    ].some(elemento => !elemento)) {
        console.error('Faltan elementos HTML del catálogo.');
        return;
    }

    // =====================================
    // FUNCIONES AUXILIARES
    // =====================================

    const formateadorPrecio = new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 0
    });

    const formatoPrecio = precio =>
        formateadorPrecio.format(precio);

    const normalizar = valor =>
        String(valor ?? '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim()
            .toLowerCase();

    const escapar = valor =>
        String(valor ?? '').replace(/[&<>"']/g, caracter => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[caracter]);

    const valoresUnicos = valores =>
        [...new Set(valores.filter(Boolean))]
            .sort((a, b) => a.localeCompare(b, 'es'));

    const obtenerCompatibilidades = producto =>
        Array.isArray(producto.compatibilidades)
            ? producto.compatibilidades
            : [];

    function obtenerImagen(producto) {
        const ruta = producto.imagen || '';

        return /^\/imgs\/productos\/[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp)$/i
            .test(ruta) ? ruta : '';
    }

    function normalizarCantidad(cantidad, stock) {
        if (stock <= 0) return 0;

        cantidad = Number(cantidad);

        if (!Number.isInteger(cantidad))
            cantidad = 1;

        return Math.min(stock, Math.max(1, cantidad));
    }

    // =====================================
    // ALMACENAMIENTO DE SELECCIÓN
    // =====================================

    function recuperarSeleccion() {
        try {
            const datos = JSON.parse(
                localStorage.getItem('presupuesto')
            );

            return Array.isArray(datos)
                ? datos.filter(item => item && typeof item === 'object')
                : [];

        } catch {
            return [];
        }
    }

    function guardarSeleccion() {
        try {
            localStorage.setItem(
                'presupuesto',
                JSON.stringify(seleccion)
            );

            return true;

        } catch (error) {
            console.error('No se pudo guardar el presupuesto:', error);
            return false;
        }
    }

    const estaSeleccionado = codigo =>
        seleccion.some(item => item.codigo === codigo);

    function crearItemSeleccion(producto, cantidad) {
        return {
            codigo: producto.codigo,
            nombre: producto.nombre,
            marca: producto.marca,
            precio: formatoPrecio(producto.precio),
            cantidad: normalizarCantidad(cantidad, producto.stock),
            stock: producto.stock,
            imagen: obtenerImagen(producto),
            descripcion: producto.descripcion ||
                `Repuesto de la categoría ${producto.categoria}.`
        };
    }

    // =====================================
    // SINCRONIZAR SELECCIÓN CON INVENTARIO
    // =====================================

    function sincronizarSeleccion() {
        const anterior = recuperarSeleccion();
        const registrados = new Set();

        seleccion = [];

        anterior.forEach(item => {
            const producto = productosPorCodigo.get(item.codigo);

            if (!producto || producto.stock <= 0 ||
                registrados.has(item.codigo)) return;

            seleccion.push(
                crearItemSeleccion(producto, item.cantidad)
            );

            registrados.add(item.codigo);
        });

        cantidades.clear();

        productos.forEach(producto => {
            const item = seleccion.find(
                seleccionado => seleccionado.codigo === producto.codigo
            );

            cantidades.set(
                producto.codigo,
                normalizarCantidad(item?.cantidad ?? 1, producto.stock)
            );
        });

        guardarSeleccion();
    }

    // =====================================
    // CARGAR PRODUCTOS DESDE LA API
    // =====================================

    async function cargarProductos() {
        contador.textContent = 'Cargando catálogo...';
        sinResultados.hidden = true;
        paginacion.hidden = true;
        irPresupuesto.disabled = true;

        try {
            const respuesta = await fetch('/api/catalogo', {
                method: 'GET',
                headers: {
                    Accept: 'application/json'
                },
                cache: 'no-store'
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok || !resultado.ok ||
                !Array.isArray(resultado.datos)) {
                throw new Error(
                    resultado.mensaje || 'No se pudo cargar el catálogo.'
                );
            }

            productos = resultado.datos;

            productosPorCodigo.clear();

            productos.forEach(producto => {
                productosPorCodigo.set(producto.codigo, producto);
            });

            sincronizarSeleccion();
            cargarFiltros();
            actualizarSeleccion();
            renderizarCatalogo();

            return true;

        } catch (error) {
            console.error('Error al cargar catálogo:', error);

            contador.textContent =
                'No se pudo cargar el catálogo. Intentá nuevamente.';

            lista.replaceChildren();

            const reintentar = document.createElement('button');

            reintentar.type = 'button';
            reintentar.className = 'producto-button';
            reintentar.textContent = 'Reintentar';

            reintentar.addEventListener('click', () => {
                window.location.reload();
            });

            lista.appendChild(reintentar);

            return false;
        }
    }

    // =====================================
    // FILTROS DINÁMICOS
    // =====================================

    function cargarOpciones(select, valores, inicial, etiquetas = {}) {
        select.replaceChildren(new Option(inicial, ''));

        valores.forEach(valor => {
            select.add(new Option(
                etiquetas[valor] || valor,
                valor
            ));
        });
    }

    function cargarFiltros() {
        const compatibilidades = productos.flatMap(
            obtenerCompatibilidades
        );

        const tipos = valoresUnicos(
            compatibilidades.map(v => v.tipo)
        );

        const categorias = valoresUnicos(
            productos.map(p => p.categoria)
        );

        cargarOpciones(tipo, tipos, 'Todos', tiposVehiculos);
        cargarOpciones(categoria, categorias, 'Todas');

        actualizarMarcas(false);
    }

    function actualizarMarcas(renderizar = true) {
        const compatibilidades = productos
            .flatMap(obtenerCompatibilidades)
            .filter(v => !tipo.value || v.tipo === tipo.value);

        const marcas = valoresUnicos(
            compatibilidades.map(v => v.vehiculoMarca)
        );

        cargarOpciones(marca, marcas, 'Todas');
        actualizarModelos(false);

        if (renderizar) filtrarProductos();
    }

    function actualizarModelos(renderizar = true) {
        const compatibilidades = productos
            .flatMap(obtenerCompatibilidades)
            .filter(v =>
                (!tipo.value || v.tipo === tipo.value) &&
                (!marca.value || v.vehiculoMarca === marca.value)
            );

        const modelos = valoresUnicos(
            compatibilidades.map(v => v.modelo)
        );

        cargarOpciones(modelo, modelos, 'Todos');

        if (renderizar) filtrarProductos();
    }

    // =====================================
    // FILTRADO Y ORDENAMIENTO
    // =====================================

    function obtenerProductosFiltrados() {
        const texto = normalizar(busqueda.value);

        const filtroVehiculo = Boolean(
            tipo.value || marca.value ||
            modelo.value || anio.value
        );

        const filtrados = productos.filter(producto => {
            const coincideTexto = [
                producto.nombre,
                producto.codigo,
                producto.marca
            ].some(valor =>
                normalizar(valor).includes(texto)
            );

            const coincideCategoria =
                !categoria.value ||
                producto.categoria === categoria.value;

            const coincideVehiculo =
                !filtroVehiculo ||
                obtenerCompatibilidades(producto).some(v =>
                    (!tipo.value || v.tipo === tipo.value) &&
                    (!marca.value || v.vehiculoMarca === marca.value) &&
                    (!modelo.value || v.modelo === modelo.value) &&
                    (!anio.value || (
                        Number(anio.value) >= v.desde &&
                        Number(anio.value) <= v.hasta
                    ))
                );

            return coincideTexto &&
                coincideCategoria &&
                coincideVehiculo;
        });

        const prioridad = new Map(
            seleccion.map((item, indice) => [item.codigo, indice])
        );

        filtrados.sort((a, b) =>
            (prioridad.get(b.codigo) ?? -1) -
            (prioridad.get(a.codigo) ?? -1)
        );

        return filtrados;
    }

    function filtrarProductos() {
        paginaActual = 1;
        renderizarCatalogo();
    }

    // =====================================
    // CREAR TARJETAS
    // =====================================

    function crearTarjeta(producto) {
        const tarjeta = document.createElement('article');

        tarjeta.className = 'producto-card';
        tarjeta.dataset.codigo = producto.codigo;

        const seleccionado = estaSeleccionado(producto.codigo);
        const agotado = producto.stock <= 0;

        const cantidad = normalizarCantidad(
            cantidades.get(producto.codigo) ?? 1,
            producto.stock
        );

        const codigo = escapar(producto.codigo);
        const nombre = escapar(producto.nombre);
        const rutaImagen = obtenerImagen(producto);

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

                <img alt="${nombre}" loading="lazy" hidden>

                <span class="imagen-fallback">
                    Imagen no disponible
                </span>

            </div>

            <div class="producto-info">

                <span class="producto-categoria">
                    ${escapar(producto.categoria)}
                </span>

                <h3>${nombre}</h3>

                <p>Código: ${codigo}</p>
                <p>Marca: ${escapar(producto.marca)}</p>

                <p class="producto-precio">
                    ${formatoPrecio(producto.precio)}
                </p>

                <p>
                    ${agotado
                        ? 'Sin stock disponible'
                        : `Stock: ${producto.stock} unidades`}
                </p>

                <button type="button" class="producto-button">
                    Ver producto
                </button>

                <div class="cantidad-seleccion">

                    <label for="cantidad-${codigo}">
                        Cantidad:
                    </label>

                    <div class="cantidad-control">

                        <button type="button"
                            class="cantidad-btn cantidad-menos"
                            aria-label="Disminuir cantidad"
                            ${cantidad <= 1 ? 'disabled' : ''}>
                            &minus;
                        </button>

                        <input type="number"
                            id="cantidad-${codigo}"
                            class="cantidad-producto"
                            value="${cantidad}"
                            min="${agotado ? 0 : 1}"
                            max="${producto.stock}"
                            readonly
                            ${agotado ? 'disabled' : ''}>

                        <button type="button"
                            class="cantidad-btn cantidad-mas"
                            aria-label="Aumentar cantidad"
                            ${cantidad >= producto.stock ? 'disabled' : ''}>
                            +
                        </button>

                    </div>

                </div>

                <button type="button"
                    class="seleccionar-producto ${seleccionado ? 'seleccionado' : ''}"
                    aria-pressed="${seleccionado}"
                    ${agotado ? 'disabled' : ''}>

                    ${agotado
                        ? 'Producto agotado'
                        : seleccionado
                            ? 'Quitar de mi selección'
                            : 'Agregar a mi selección'}

                </button>

            </div>
        `;

        const imagen = tarjeta.querySelector('.producto-imagen img');
        const fallback = tarjeta.querySelector('.imagen-fallback');

        if (rutaImagen) {
            imagen.addEventListener('load', () => {
                imagen.hidden = false;
                fallback.hidden = true;
            });

            imagen.addEventListener('error', () => {
                imagen.hidden = true;
                fallback.hidden = false;
            });

            imagen.src = rutaImagen;

            if (imagen.complete && imagen.naturalWidth > 0) {
                imagen.hidden = false;
                fallback.hidden = true;
            }
        }

        return tarjeta;
    }

    // =====================================
    // CONTROL DE CANTIDADES
    // =====================================

    function actualizarCantidad(tarjeta, producto, cantidad) {
        if (producto.stock <= 0) return;

        cantidad = normalizarCantidad(cantidad, producto.stock);

        const campo = tarjeta.querySelector('.cantidad-producto');
        const menos = tarjeta.querySelector('.cantidad-menos');
        const mas = tarjeta.querySelector('.cantidad-mas');

        campo.value = cantidad;

        menos.disabled = cantidad <= 1;
        mas.disabled = cantidad >= producto.stock;

        cantidades.set(producto.codigo, cantidad);

        const seleccionado = seleccion.find(
            item => item.codigo === producto.codigo
        );

        if (seleccionado) {
            seleccionado.cantidad = cantidad;

            guardarSeleccion();
            actualizarSeleccion();
        }
    }

    // =====================================
    // RESUMEN DE SELECCIÓN
    // =====================================

    function actualizarSeleccion() {
        const unidades = seleccion.reduce(
            (total, item) => total + item.cantidad,
            0
        );

        const totalProductos = seleccion.length;
        const haySeleccion = totalProductos > 0;

        const textoUnidades = unidades === 1
            ? 'unidad' : 'unidades';

        const textoProductos = totalProductos === 1
            ? 'producto' : 'productos';

        const resumen =
            `${unidades} ${textoUnidades} de ` +
            `${totalProductos} ${textoProductos}`;

        contadorSeleccion.textContent = haySeleccion
            ? resumen
            : '0 productos seleccionados';

        contadorSeleccionInferior.textContent = haySeleccion
            ? `${resumen} en tu selección.`
            : 'Todavía no seleccionaste productos.';

        irPresupuesto.disabled = !haySeleccion;

        resumenSuperior.classList.toggle(
            'seleccion-activa', haySeleccion
        );

        resumenPresupuesto.classList.toggle(
            'presupuesto-activo', haySeleccion
        );

        if (productoActual) {
            const seleccionado = estaSeleccionado(
                productoActual.codigo
            );

            const agotado = productoActual.stock <= 0;

            agregarModal.disabled = agotado;

            agregarModal.textContent = agotado
                ? 'Producto agotado'
                : seleccionado
                    ? 'Quitar de mi selección'
                    : 'Agregar a mi selección';

            agregarModal.classList.toggle(
                'seleccionado', seleccionado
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
            if (producto.stock <= 0) return;

            cantidad = normalizarCantidad(
                cantidad, producto.stock
            );

            cantidades.set(producto.codigo, cantidad);

            seleccion.push(
                crearItemSeleccion(producto, cantidad)
            );

            paginaActual = 1;
        }

        guardarSeleccion();
        actualizarSeleccion();
        renderizarCatalogo();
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

        const inicio =
            (paginaActual - 1) * PRODUCTOS_POR_PAGINA;

        const productosPagina = filtrados.slice(
            inicio,
            inicio + PRODUCTOS_POR_PAGINA
        );

        const fragmento = document.createDocumentFragment();

        productosPagina.forEach(producto => {
            fragmento.appendChild(crearTarjeta(producto));
        });

        lista.replaceChildren(fragmento);

        contador.textContent =
            `Se encontraron ${total} de ${productos.length} productos.`;

        sinResultados.hidden = total !== 0;

        renderizarPaginacion(total);
    }

    // =====================================
    // PAGINACIÓN
    // =====================================

    function crearBotonPagina(
        texto, pagina, deshabilitado = false,
        activo = false, etiqueta = ''
    ) {
        const boton = document.createElement('button');

        boton.type = 'button';
        boton.className = 'pagina-button';
        boton.textContent = texto;
        boton.dataset.pagina = pagina;
        boton.disabled = deshabilitado;

        if (etiqueta)
            boton.setAttribute('aria-label', etiqueta);

        if (activo) {
            boton.classList.add('pagina-activa');
            boton.setAttribute('aria-current', 'page');
        }

        return boton;
    }

    function renderizarPaginacion(total) {
        controlesPaginacion.replaceChildren();

        paginacion.hidden = total === 0;

        if (!total) {
            informacionPagina.textContent = '';
            return;
        }

        const desde =
            (paginaActual - 1) * PRODUCTOS_POR_PAGINA + 1;

        const hasta = Math.min(
            paginaActual * PRODUCTOS_POR_PAGINA,
            total
        );

        informacionPagina.textContent =
            `Mostrando ${desde}–${hasta} de ${total} productos`;

        controlesPaginacion.appendChild(
            crearBotonPagina(
                '‹', paginaActual - 1,
                paginaActual === 1,
                false, 'Página anterior'
            )
        );

        for (let pagina = 1; pagina <= totalPaginas; pagina++) {
            controlesPaginacion.appendChild(
                crearBotonPagina(
                    pagina, pagina, false,
                    pagina === paginaActual,
                    `Página ${pagina}`
                )
            );
        }

        controlesPaginacion.appendChild(
            crearBotonPagina(
                '›', paginaActual + 1,
                paginaActual === totalPaginas,
                false, 'Página siguiente'
            )
        );
    }

    // =====================================
    // MODAL DE PRODUCTOS
    // =====================================

    function abrirProducto(producto) {
        productoActual = producto;

        const compatibilidades = obtenerCompatibilidades(producto);

        $('modalNombre').textContent = producto.nombre;
        $('modalCategoria').textContent = producto.categoria;
        $('modalCodigo').textContent = `Código: ${producto.codigo}`;
        $('modalMarca').textContent = `Marca: ${producto.marca}`;

        $('modalDescripcion').textContent =
            producto.descripcion || 'Sin descripción disponible.';

        $('modalCompatibilidad').textContent =
            compatibilidades.length
                ? compatibilidades.map(v =>
                    `${v.vehiculoMarca} ${v.modelo}, ` +
                    `años ${v.desde} a ${v.hasta}`
                ).join(' · ')
                : 'Sin compatibilidades registradas.';

        $('modalStock').textContent = producto.stock > 0
            ? `Stock disponible: ${producto.stock} unidades.`
            : 'Producto agotado.';

        $('modalPrecio').textContent =
            formatoPrecio(producto.precio);

        modal.hidden = false;

        actualizarSeleccion();
    }

    // =====================================
    // INICIALIZACIÓN
    // =====================================

    const cargado = await cargarProductos();

    if (!cargado) return;

    // =====================================
    // EVENTOS DE FILTROS
    // =====================================

    busqueda.addEventListener('input', filtrarProductos);

    tipo.addEventListener('change', () => actualizarMarcas());

    marca.addEventListener('change', () => actualizarModelos());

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
    // EVENTOS DE TARJETAS
    // =====================================

    lista.addEventListener('click', evento => {
        const tarjeta = evento.target.closest('.producto-card');

        if (!tarjeta) return;

        const producto = productosPorCodigo.get(
            tarjeta.dataset.codigo
        );

        if (!producto) return;

        const campo = tarjeta.querySelector('.cantidad-producto');

        if (evento.target.closest('.producto-button')) {
            abrirProducto(producto);
            return;
        }

        if (producto.stock <= 0) return;

        if (evento.target.closest('.cantidad-menos')) {
            actualizarCantidad(
                tarjeta, producto, Number(campo.value) - 1
            );

            return;
        }

        if (evento.target.closest('.cantidad-mas')) {
            actualizarCantidad(
                tarjeta, producto, Number(campo.value) + 1
            );

            return;
        }

        if (evento.target.closest('.seleccionar-producto')) {
            cambiarSeleccion(producto, Number(campo.value));
        }
    });

    // =====================================
    // EVENTOS DEL MODAL
    // =====================================

    agregarModal.addEventListener('click', () => {
        if (!productoActual || productoActual.stock <= 0) return;

        cambiarSeleccion(
            productoActual,
            cantidades.get(productoActual.codigo) ?? 1
        );
    });

    cerrarModal.addEventListener('click', () => {
        modal.hidden = true;
    });

    modal.addEventListener('click', evento => {
        if (evento.target === modal)
            modal.hidden = true;
    });

    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape')
            modal.hidden = true;
    });

    // =====================================
    // EVENTOS DE PAGINACIÓN
    // =====================================

    controlesPaginacion.addEventListener('click', evento => {
        const boton = evento.target.closest('.pagina-button');

        if (!boton || boton.disabled) return;

        const pagina = Number(boton.dataset.pagina);

        if (!Number.isInteger(pagina) ||
            pagina < 1 || pagina > totalPaginas ||
            pagina === paginaActual) return;

        paginaActual = pagina;

        renderizarCatalogo();

        resultadosCatalogo.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });

    pantallaMovil.addEventListener('change', evento => {
        PRODUCTOS_POR_PAGINA = evento.matches ? 10 : 30;
        paginaActual = 1;

        renderizarCatalogo();
    });

    // =====================================
    // SOLICITAR PRESUPUESTO
    // =====================================

    irPresupuesto.addEventListener('click', () => {
        if (!seleccion.length) return;

        if (guardarSeleccion()) {
            window.location.href = '/presupuesto';
        } else {
            contadorSeleccionInferior.textContent =
                'No se pudo guardar tu selección.';
        }
    });

});