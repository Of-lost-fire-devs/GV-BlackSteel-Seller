document.addEventListener('DOMContentLoaded', () => {

    // =====================================
    // CONFIGURACIÓN Y ELEMENTOS HTML
    // =====================================

    const STORAGE_KEY = 'presupuesto';

    const $ = id => document.getElementById(id);

    const lista = $('productosPresupuesto');
    const vacio = $('presupuestoVacio');
    const contador = $('cantidadProductos');
    const resumen = $('resumenPresupuesto');
    const resumenProductos = $('resumenProductos');
    const resumenUnidades = $('resumenUnidades');
    const totalPresupuesto = $('totalPresupuesto');
    const continuar = $('continuarContacto');
    const estado = $('presupuestoEstado');

    const formateador = new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });

    const formatoPrecio = precio => formateador.format(precio);

    let presupuesto = recuperarPresupuesto();

    // =====================================
    // ALMACENAMIENTO
    // =====================================

    function recuperarPresupuesto() {

        try {

            const datos = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

            if (!Array.isArray(datos)) return [];

            return datos
                .filter(p => p && typeof p.codigo === 'string')
                .map(p => {

                    const stockValido =
                        p.stock != null &&
                        Number.isInteger(Number(p.stock)) &&
                        Number(p.stock) >= 0;

                    const stock = stockValido
                        ? Number(p.stock)
                        : null;

                    const cantidad = Math.max(
                        1,
                        Math.trunc(Number(p.cantidad)) || 1
                    );

                    return {
                        ...p,
                        stock,
                        cantidad: stock === null
                            ? cantidad
                            : Math.min(cantidad, stock)
                    };
                });

        } catch {
            return [];
        }
    }

    function guardarPresupuesto() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(presupuesto)
            );

            estado.textContent = '';

            return true;

        } catch {

            estado.textContent =
                'No se pudo guardar el presupuesto. Intentá nuevamente.';

            return false;
        }
    }

    // =====================================
    // PRECIOS Y SEGURIDAD DEL TEXTO
    // =====================================

    function convertirPrecio(precio) {

        if (typeof precio === 'number') {
            return Number.isFinite(precio)
                ? Math.max(0, precio)
                : 0;
        }

        const valor = Number(
            String(precio ?? '')
                .replace(/[^\d,.-]/g, '')
                .replace(/\./g, '')
                .replace(',', '.')
        );

        return Number.isFinite(valor)
            ? Math.max(0, valor)
            : 0;
    }

    function escaparHTML(valor) {

        const caracteres = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return String(valor ?? '').replace(
            /[&<>"']/g,
            caracter => caracteres[caracter]
        );
    }

    // =====================================
    // CREAR TARJETA DE PRODUCTO
    // =====================================

    function crearProducto(producto) {

        const articulo = document.createElement('article');

        articulo.className = 'presupuesto-producto';
        articulo.dataset.codigo = producto.codigo;

        const codigo = escaparHTML(producto.codigo);
        const nombre = escaparHTML(producto.nombre);
        const marca = escaparHTML(producto.marca);

        const descripcion = escaparHTML(
            producto.descripcion ||
            `Repuesto ${producto.nombre} de marca ${producto.marca}.`
        );

        const rutaImagen = producto.imagen ||
            `/imgs/productos/${encodeURIComponent(producto.codigo)}.jpg`;

        const precio = convertirPrecio(producto.precio);
        const cantidad = producto.cantidad;
        const subtotal = precio * cantidad;

        const tieneStock = producto.stock !== null;

        const limiteAlcanzado =
            tieneStock && cantidad >= producto.stock;

        const stockTexto = tieneStock
            ? `Stock de muestra: ${producto.stock}`
            : 'Stock a confirmar';

        articulo.innerHTML = `

            <div class="presupuesto-imagen">

                <img
                    src="${escaparHTML(rutaImagen)}"
                    alt="${nombre}"
                    loading="lazy"
                >

                <span class="presupuesto-imagen-fallback" hidden>
                    Imagen no disponible
                </span>

            </div>

            <div class="presupuesto-info">

                <span class="presupuesto-codigo">
                    ${codigo}
                </span>

                <h3>${nombre}</h3>

                <p>Marca: ${marca}</p>

                <p class="presupuesto-descripcion">
                    ${descripcion}
                </p>

                <p>Precio unitario</p>

                <p class="presupuesto-precio">
                    ${formatoPrecio(precio)}
                </p>

            </div>

            <div class="presupuesto-controles">

                <span class="cantidad-etiqueta">
                    Cantidad
                </span>

                <div class="cantidad-controles">

                    <button
                        type="button"
                        class="presupuesto-cantidad-btn presupuesto-menos"
                        data-accion="restar"
                        aria-label="Disminuir cantidad de ${nombre}"
                        ${cantidad <= 1 ? 'disabled' : ''}
                    >
                        &minus;
                    </button>

                    <span class="presupuesto-cantidad">
                        ${cantidad}
                    </span>

                    <button
                        type="button"
                        class="presupuesto-cantidad-btn presupuesto-mas"
                        data-accion="sumar"
                        aria-label="Aumentar cantidad de ${nombre}"
                        ${limiteAlcanzado ? 'disabled' : ''}
                    >
                        +
                    </button>

                </div>

                <span class="presupuesto-stock">
                    ${stockTexto}
                </span>

                <div class="presupuesto-subtotal">

                    <span>Subtotal</span>

                    <strong>
                        ${formatoPrecio(subtotal)}
                    </strong>

                </div>

                <button
                    type="button"
                    class="presupuesto-eliminar"
                    data-accion="eliminar"
                >
                    Eliminar producto
                </button>

            </div>
        `;

        // CONTROL DE IMÁGENES

        const imagen = articulo.querySelector('img');

        const fallback = articulo.querySelector(
            '.presupuesto-imagen-fallback'
        );

        function actualizarImagen(disponible) {
            imagen.hidden = !disponible;
            fallback.hidden = disponible;
        }

        imagen.addEventListener('load', () => {
            actualizarImagen(true);
        });

        imagen.addEventListener('error', () => {
            actualizarImagen(false);
        });

        if (imagen.complete) {
            actualizarImagen(imagen.naturalWidth > 0);
        }

        return articulo;
    }

    // =====================================
    // ACTUALIZAR RESUMEN Y TOTALES
    // =====================================

    function actualizarResumen() {

        const productos = presupuesto.length;

        const unidades = presupuesto.reduce(
            (total, p) => total + p.cantidad,
            0
        );

        const total = presupuesto.reduce(
            (acumulado, p) =>
                acumulado + convertirPrecio(p.precio) * p.cantidad,
            0
        );

        const textoProductos =
            productos === 1 ? 'producto' : 'productos';

        const textoUnidades =
            unidades === 1 ? 'unidad' : 'unidades';

        contador.textContent =
            `${productos} ${textoProductos} · ${unidades} ${textoUnidades}`;

        resumenProductos.textContent = productos;
        resumenUnidades.textContent = unidades;
        totalPresupuesto.textContent = formatoPrecio(total);

        const hayProductos = productos > 0;

        vacio.hidden = hayProductos;
        resumen.hidden = !hayProductos;

        continuar.disabled =
            !hayProductos ||
            presupuesto.some(p => p.cantidad < 1);
    }

    // =====================================
    // MOSTRAR PRESUPUESTO
    // =====================================

    function mostrarPresupuesto() {

        const fragmento = document.createDocumentFragment();

        presupuesto.forEach(producto => {
            fragmento.appendChild(crearProducto(producto));
        });

        lista.replaceChildren(fragmento);

        actualizarResumen();
    }

    // =====================================
    // ACTUALIZAR CANTIDADES
    // =====================================

    function actualizarProducto(tarjeta, producto) {

        const cantidad = producto.cantidad;

        tarjeta.querySelector(
            '.presupuesto-cantidad'
        ).textContent = cantidad;

        tarjeta.querySelector(
            '.presupuesto-subtotal strong'
        ).textContent = formatoPrecio(
            convertirPrecio(producto.precio) * cantidad
        );

        tarjeta.querySelector(
            '.presupuesto-menos'
        ).disabled = cantidad <= 1;

        tarjeta.querySelector(
            '.presupuesto-mas'
        ).disabled =
            producto.stock !== null &&
            cantidad >= producto.stock;

        actualizarResumen();
    }

    // =====================================
    // EVENTOS DE PRODUCTOS
    // =====================================

    lista.addEventListener('click', evento => {

        const boton = evento.target.closest(
            'button[data-accion]'
        );

        if (!boton || boton.disabled) return;

        const tarjeta = boton.closest(
            '.presupuesto-producto'
        );

        if (!tarjeta) return;

        const indice = presupuesto.findIndex(
            p => p.codigo === tarjeta.dataset.codigo
        );

        if (indice < 0) return;

        const producto = presupuesto[indice];

        switch (boton.dataset.accion) {

            case 'sumar':

                if (
                    producto.stock === null ||
                    producto.cantidad < producto.stock
                ) {
                    producto.cantidad++;
                }

                break;

            case 'restar':

                producto.cantidad = Math.max(
                    1,
                    producto.cantidad - 1
                );

                break;

            case 'eliminar':

                presupuesto.splice(indice, 1);

                guardarPresupuesto();

                tarjeta.remove();

                actualizarResumen();

                return;

            default:
                return;
        }

        guardarPresupuesto();

        actualizarProducto(tarjeta, producto);
    });

    // =====================================
    // CONTINUAR HACIA CONTACTO
    // =====================================

    continuar.addEventListener('click', () => {

        if (
            presupuesto.length === 0 ||
            presupuesto.some(p => p.cantidad < 1)
        ) {
            return;
        }

        if (!guardarPresupuesto()) return;

        window.location.href = '/contacto?tipo=presupuesto';
    });

    // =====================================
    // INICIALIZACIÓN
    // =====================================

    mostrarPresupuesto();

});