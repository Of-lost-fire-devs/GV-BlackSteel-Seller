
document.addEventListener('DOMContentLoaded', () => {

    // =====================================
    // DATOS DE LOS 30 PRODUCTOS DE MUESTRA
    // =====================================

    const productos = [
        {
            codigo:'FR-001', nombre:'Pastillas de freno delanteras',
            marca:'Bosch', categoria:'frenos', tipo:'auto',
            vehiculoMarca:'toyota', modelo:'corolla',
            desde:2015, hasta:2022, precio:25000, stock:12
        },
        {
            codigo:'FL-002', nombre:'Filtro de aceite',
            marca:'Mann', categoria:'filtros', tipo:'auto',
            vehiculoMarca:'volkswagen', modelo:'gol',
            desde:2010, hasta:2020, precio:12500, stock:10
        },
        {
            codigo:'TR-003', nombre:'Kit de transmisión',
            marca:'DID', categoria:'transmision', tipo:'moto',
            vehiculoMarca:'honda', modelo:'wave',
            desde:2015, hasta:2025, precio:32000, stock:8
        },
        {
            codigo:'MT-004', nombre:'Juego de juntas de motor',
            marca:'Taranto', categoria:'motor', tipo:'auto',
            vehiculoMarca:'toyota', modelo:'corolla',
            desde:2018, hasta:2024, precio:48000, stock:6
        },
        {
            codigo:'SU-005', nombre:'Amortiguador delantero',
            marca:'Monroe', categoria:'suspension', tipo:'auto',
            vehiculoMarca:'ford', modelo:'ka',
            desde:2016, hasta:2021, precio:56000, stock:7
        },
        {
            codigo:'EL-006', nombre:'Bujía de encendido',
            marca:'NGK', categoria:'electricidad', tipo:'moto',
            vehiculoMarca:'honda', modelo:'wave',
            desde:2018, hasta:2025, precio:8500, stock:20
        },
        {
            codigo:'FR-007', nombre:'Disco de freno',
            marca:'Fremax', categoria:'frenos', tipo:'auto',
            vehiculoMarca:'volkswagen', modelo:'gol',
            desde:2014, hasta:2022, precio:39000, stock:9
        },
        {
            codigo:'FL-008', nombre:'Filtro de aire',
            marca:'Fram', categoria:'filtros', tipo:'moto',
            vehiculoMarca:'yamaha', modelo:'fz',
            desde:2017, hasta:2025, precio:14500, stock:15
        },
        {
            codigo:'TR-009', nombre:'Cadena de transmisión',
            marca:'DID', categoria:'transmision', tipo:'moto',
            vehiculoMarca:'yamaha', modelo:'fz',
            desde:2017, hasta:2025, precio:22000, stock:11
        },
        {
            codigo:'MT-010', nombre:'Correa de distribución',
            marca:'Continental', categoria:'motor', tipo:'auto',
            vehiculoMarca:'ford', modelo:'ka',
            desde:2016, hasta:2021, precio:28500, stock:5
        },
        {
            codigo:'FR-011', nombre:'Pastillas de freno traseras',
            marca:'Bosch', categoria:'frenos', tipo:'auto',
            vehiculoMarca:'toyota', modelo:'corolla',
            desde:2015, hasta:2022, precio:23000, stock:8
        },
        {
            codigo:'FL-012', nombre:'Filtro de combustible',
            marca:'Mann', categoria:'filtros', tipo:'auto',
            vehiculoMarca:'volkswagen', modelo:'gol',
            desde:2010, hasta:2020, precio:11000, stock:12
        },
        {
            codigo:'MT-013', nombre:'Pistón de motor',
            marca:'Taranto', categoria:'motor', tipo:'moto',
            vehiculoMarca:'honda', modelo:'wave',
            desde:2015, hasta:2025, precio:35000, stock:4
        },
        {
            codigo:'SU-014', nombre:'Amortiguador trasero',
            marca:'Monroe', categoria:'suspension', tipo:'auto',
            vehiculoMarca:'ford', modelo:'ka',
            desde:2016, hasta:2021, precio:52000, stock:6
        },
        {
            codigo:'EL-015', nombre:'Batería',
            marca:'Bosch', categoria:'electricidad', tipo:'auto',
            vehiculoMarca:'toyota', modelo:'corolla',
            desde:2015, hasta:2022, precio:78000, stock:5
        },
        {
            codigo:'TR-016', nombre:'Piñón de transmisión',
            marca:'DID', categoria:'transmision', tipo:'moto',
            vehiculoMarca:'yamaha', modelo:'fz',
            desde:2017, hasta:2025, precio:18000, stock:9
        },
        {
            codigo:'FL-017', nombre:'Filtro de habitáculo',
            marca:'Fram', categoria:'filtros', tipo:'auto',
            vehiculoMarca:'ford', modelo:'ka',
            desde:2016, hasta:2021, precio:13500, stock:10
        },
        {
            codigo:'FR-018', nombre:'Disco de freno trasero',
            marca:'Fremax', categoria:'frenos', tipo:'auto',
            vehiculoMarca:'toyota', modelo:'corolla',
            desde:2018, hasta:2024, precio:42000, stock:7
        },
        {
            codigo:'EL-019', nombre:'Regulador de voltaje',
            marca:'NGK', categoria:'electricidad', tipo:'moto',
            vehiculoMarca:'honda', modelo:'wave',
            desde:2018, hasta:2025, precio:19500, stock:6
        },
        {
            codigo:'MT-020', nombre:'Árbol de levas',
            marca:'Taranto', categoria:'motor', tipo:'auto',
            vehiculoMarca:'volkswagen', modelo:'gol',
            desde:2014, hasta:2022, precio:68000, stock:3
        },
        {
            codigo:'SU-021', nombre:'Bujes de suspensión',
            marca:'Monroe', categoria:'suspension', tipo:'auto',
            vehiculoMarca:'toyota', modelo:'corolla',
            desde:2015, hasta:2022, precio:16500, stock:12
        },
        {
            codigo:'TR-022', nombre:'Corona de transmisión',
            marca:'DID', categoria:'transmision', tipo:'moto',
            vehiculoMarca:'honda', modelo:'wave',
            desde:2015, hasta:2025, precio:21000, stock:8
        },
        {
            codigo:'FL-023', nombre:'Filtro de aceite para moto',
            marca:'Fram', categoria:'filtros', tipo:'moto',
            vehiculoMarca:'yamaha', modelo:'fz',
            desde:2017, hasta:2025, precio:9500, stock:14
        },
        {
            codigo:'EL-024', nombre:'Bobina de encendido',
            marca:'NGK', categoria:'electricidad', tipo:'auto',
            vehiculoMarca:'ford', modelo:'ka',
            desde:2016, hasta:2021, precio:31000, stock:5
        },
        {
            codigo:'MT-025', nombre:'Juego de aros de pistón',
            marca:'Taranto', categoria:'motor', tipo:'moto',
            vehiculoMarca:'honda', modelo:'wave',
            desde:2015, hasta:2025, precio:27000, stock:7
        },
        {
            codigo:'FR-026', nombre:'Líquido de frenos',
            marca:'Bosch', categoria:'frenos', tipo:'auto',
            vehiculoMarca:'volkswagen', modelo:'gol',
            desde:2010, hasta:2020, precio:9000, stock:20
        },
        {
            codigo:'SU-027', nombre:'Resorte de suspensión',
            marca:'Monroe', categoria:'suspension', tipo:'auto',
            vehiculoMarca:'ford', modelo:'ka',
            desde:2016, hasta:2021, precio:29500, stock:6
        },
        {
            codigo:'TR-028', nombre:'Cable de embrague',
            marca:'DID', categoria:'transmision', tipo:'moto',
            vehiculoMarca:'yamaha', modelo:'fz',
            desde:2017, hasta:2025, precio:12500, stock:10
        },
        {
            codigo:'EL-029', nombre:'Faro delantero',
            marca:'NGK', categoria:'electricidad', tipo:'moto',
            vehiculoMarca:'honda', modelo:'wave',
            desde:2018, hasta:2025, precio:38000, stock:4
        },
        {
            codigo:'MT-030', nombre:'Bomba de aceite',
            marca:'Taranto', categoria:'motor', tipo:'auto',
            vehiculoMarca:'toyota', modelo:'corolla',
            desde:2018, hasta:2024, precio:44000, stock:5
        }
    ];

    // =====================================
    // ELEMENTOS HTML
    // =====================================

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
    const irPresupuesto = document.getElementById('irPresupuesto');

    const modal = document.getElementById('productoModal');
    const cerrarModal = document.getElementById('cerrarModal');
    const agregarModal = document.getElementById('agregarDesdeModal');

    if (!lista || !busqueda || !tipo || !marca || !modelo ||
        !anio || !categoria || !contador || !sinResultados ||
        !limpiar || !contadorSeleccion || !irPresupuesto ||
        !modal || !cerrarModal || !agregarModal) {
        console.error('Faltan elementos HTML necesarios del catálogo.');
        return;
    }

    // =====================================
    // SELECCIÓN GUARDADA
    // =====================================

    let seleccion = [];

    try {
        seleccion = JSON.parse(localStorage.getItem('presupuesto')) || [];
        if (!Array.isArray(seleccion)) seleccion = [];
    } catch {
        seleccion = [];
    }

    let productoActual = null;

    function guardarSeleccion() {
        localStorage.setItem('presupuesto', JSON.stringify(seleccion));
    }

    function estaSeleccionado(codigo) {
        return seleccion.some(item => item.codigo === codigo);
    }

    // =====================================
    // CREAR TARJETAS
    // =====================================

    function formatoPrecio(precio) {
        return new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS',
            maximumFractionDigits: 0
        }).format(precio);
    }

    productos.forEach(producto => {

        const tarjeta = document.createElement('article');
        tarjeta.className = 'producto-card';

        tarjeta.dataset.codigo = producto.codigo;

        const rutaImagen = producto.imagen ||
    `/imgs/productos/${producto.codigo}.jpg`;

tarjeta.innerHTML = `
    <div class="producto-imagen">
        <img
            src="${rutaImagen}"
            alt="${producto.nombre}"
            loading="lazy"
        >
        <span class="imagen-fallback">Imagen no disponible</span>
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

                    <input
                        type="number"
                        id="cantidad-${producto.codigo}"
                        class="cantidad-producto"
                        value="1"
                        min="1"
                        max="${producto.stock}"
                    >
                </div>

                <button type="button" class="seleccionar-producto">
                    Agregar a mi selección
                </button>
            </div>
        `;
const imagen = tarjeta.querySelector('.producto-imagen img');

imagen.addEventListener('error', () => {
    imagen.hidden = true;
});
        lista.appendChild(tarjeta);
    });

    // =====================================
    // ACTUALIZAR SELECCIÓN
    // =====================================

    function actualizarSeleccion() {

        const unidades = seleccion.reduce(
            (total, item) => total + Number(item.cantidad || 1),
            0
        );

        contadorSeleccion.textContent =
            `${unidades} unidad(es) de ${seleccion.length} producto(s)`;

        irPresupuesto.disabled = seleccion.length === 0;

        lista.querySelectorAll('.producto-card').forEach(tarjeta => {

            const boton = tarjeta.querySelector('.seleccionar-producto');
            const seleccionado = estaSeleccionado(tarjeta.dataset.codigo);

            boton.textContent = seleccionado
                ? 'Quitar de mi selección'
                : 'Agregar a mi selección';

            boton.classList.toggle('seleccionado', seleccionado);
        });

        if (productoActual) {
            const seleccionado = estaSeleccionado(productoActual.codigo);

            agregarModal.textContent = seleccionado
                ? 'Quitar de mi selección'
                : 'Agregar a mi selección';
        }
    }

    function cambiarSeleccion(producto, cantidad) {

        const indice = seleccion.findIndex(
            item => item.codigo === producto.codigo
        );

        if (indice >= 0) {
            seleccion.splice(indice, 1);
        } else {
            seleccion.push({
                codigo: producto.codigo,
                nombre: producto.nombre,
                marca: producto.marca,
                precio: formatoPrecio(producto.precio),
                cantidad: cantidad || 1
            });
        }

        guardarSeleccion();
        actualizarSeleccion();
    }

    // =====================================
    // MARCAS Y MODELOS
    // =====================================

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

    // =====================================
    // FILTRAR PRODUCTOS
    // =====================================

    function filtrarProductos() {

        const texto = busqueda.value.trim().toLowerCase();
        let visibles = 0;

        lista.querySelectorAll('.producto-card').forEach(tarjeta => {

            const p = productos.find(
                item => item.codigo === tarjeta.dataset.codigo
            );

            const coincideTexto = [
                p.nombre, p.codigo, p.marca
            ].some(valor => valor.toLowerCase().includes(texto));

            const coincideTipo = !tipo.value || p.tipo === tipo.value;
            const coincideMarca = !marca.value ||
                p.vehiculoMarca === marca.value;
            const coincideModelo = !modelo.value ||
                p.modelo === modelo.value;

            const coincideAnio = !anio.value ||
                (Number(anio.value) >= p.desde &&
                 Number(anio.value) <= p.hasta);

            const coincideCategoria = !categoria.value ||
                p.categoria === categoria.value;

            const mostrar = coincideTexto &&
                coincideTipo &&
                coincideMarca &&
                coincideModelo &&
                coincideAnio &&
                coincideCategoria;

            tarjeta.hidden = !mostrar;

            if (mostrar) visibles++;
        });

        contador.textContent =
            `Se encontraron ${visibles} de ${productos.length} productos.`;

        sinResultados.hidden = visibles !== 0;
    }

    // =====================================
    // EVENTOS DE FILTROS
    // =====================================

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
    // EVENTOS DE TARJETAS Y MODAL
    // =====================================

    lista.addEventListener('click', evento => {

        const tarjeta = evento.target.closest('.producto-card');
        if (!tarjeta) return;

        const producto = productos.find(
            p => p.codigo === tarjeta.dataset.codigo
        );

        if (evento.target.closest('.producto-button')) {

            productoActual = producto;

            document.getElementById('modalNombre').textContent = producto.nombre;
            document.getElementById('modalCategoria').textContent = producto.categoria;
            document.getElementById('modalCodigo').textContent = `Código: ${producto.codigo}`;
            document.getElementById('modalMarca').textContent = `Marca: ${producto.marca}`;
            document.getElementById('modalDescripcion').textContent =
                `Repuesto de la categoría ${producto.categoria}.`;
            document.getElementById('modalCompatibilidad').textContent =
                `Compatible con ${producto.vehiculoMarca} ${producto.modelo}, años ${producto.desde} a ${producto.hasta}.`;
            document.getElementById('modalStock').textContent =
                `Stock de muestra: ${producto.stock} unidades.`;
            document.getElementById('modalPrecio').textContent =
                formatoPrecio(producto.precio);

            modal.hidden = false;
            actualizarSeleccion();
        }

        if (evento.target.closest('.seleccionar-producto')) {

            const campo = tarjeta.querySelector('.cantidad-producto');
            let cantidad = Number(campo.value);

            if (!Number.isInteger(cantidad) || cantidad < 1) {
                cantidad = 1;
                campo.value = 1;
            }

            if (cantidad > producto.stock) {
                cantidad = producto.stock;
                campo.value = cantidad;
            }

            cambiarSeleccion(producto, cantidad);
        }
    });

    agregarModal.addEventListener('click', () => {
        if (productoActual) {
            cambiarSeleccion(productoActual, 1);
        }
    });

    cerrarModal.addEventListener('click', () => {
        modal.hidden = true;
    });

    modal.addEventListener('click', evento => {
        if (evento.target === modal) modal.hidden = true;
    });

    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') modal.hidden = true;
    });

    // =====================================
    // IR A PRESUPUESTO
    // =====================================

    irPresupuesto.addEventListener('click', () => {
        if (seleccion.length > 0) {
            guardarSeleccion();
            window.location.href = '/presupuesto';
        }
    });

    // =====================================
    // INICIALIZAR
    // =====================================

    filtrarProductos();
    actualizarSeleccion();

});
