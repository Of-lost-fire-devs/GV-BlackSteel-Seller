
document.addEventListener('DOMContentLoaded', () => {

    const carrusel = document.getElementById('carruselProductos');
    const lista = document.getElementById('listaProductos');

    console.log('JavaScript del catálogo iniciado');
    console.log('Carrusel encontrado:', carrusel);
    console.log('Lista de productos encontrada:', lista);

    if (!carrusel || !lista) return;

    // 1. Productos destacados
    const productos = [
        {
            nombre: 'Pastillas de freno delanteras',
            codigo: 'FR-001',
            marca: 'Bosch',
            categoria: 'Frenos',
            precio: 25000
        },
        {
            nombre: 'Filtro de aceite',
            codigo: 'FL-002',
            marca: 'Mann',
            categoria: 'Filtros',
            precio: 12500
        },
        {
            nombre: 'Kit de transmisión',
            codigo: 'TR-003',
            marca: 'DID',
            categoria: 'Transmisión',
            precio: 32000
        },
        {
            nombre: 'Juego de juntas de motor',
            codigo: 'MT-004',
            marca: 'Taranto',
            categoria: 'Motor',
            precio: 48000
        },
        {
            nombre: 'Amortiguador delantero',
            codigo: 'SU-005',
            marca: 'Monroe',
            categoria: 'Suspensión',
            precio: 56000
        },
        {
            nombre: 'Bujía de encendido',
            codigo: 'EL-006',
            marca: 'NGK',
            categoria: 'Electricidad',
            precio: 8500
        },
        {
            nombre: 'Disco de freno',
            codigo: 'FR-007',
            marca: 'Fremax',
            categoria: 'Frenos',
            precio: 39000
        },
        {
            nombre: 'Filtro de aire',
            codigo: 'FL-008',
            marca: 'Fram',
            categoria: 'Filtros',
            precio: 14500
        }
    ];

    // 2. Formato de precios argentinos
    const formatoPrecio = new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 0
    });

    // 3. Crear las 8 tarjetas originales
    lista.innerHTML = productos.map(producto => `
        <article class="producto-card">
            <div class="producto-imagen">
                <span>Imagen del producto</span>
            </div>

            <div class="producto-info">
                <span class="producto-categoria">
                    ${producto.categoria}
                </span>

                <h3>${producto.nombre}</h3>

                <p>Código: ${producto.codigo}</p>
                <p>Marca: ${producto.marca}</p>

                <p class="producto-precio">
                    ${formatoPrecio.format(producto.precio)}
                </p>
            </div>
        </article>
    `).join('');

    // 4. Duplicar las tarjetas para el movimiento continuo
    const tarjetasOriginales = Array.from(lista.children);

    tarjetasOriginales.forEach(tarjeta => {
        lista.appendChild(tarjeta.cloneNode(true));
    });

    // 5. Calcular el ancho real de las primeras 8 tarjetas
    function calcularAnchoOriginal() {
        const primeraTarjeta = lista.children[0];
        const primeraDuplicada = lista.children[tarjetasOriginales.length];

        return primeraDuplicada.offsetLeft - primeraTarjeta.offsetLeft;
    }

    let anchoOriginal = 0;

    // 6. Preparar el movimiento
    let posicion = 0;
    let animacion = null;
    let pausado = false;
    let tiempoAnterior = null;

    const velocidad = 25; // Píxeles por segundo

    function moverCarrusel(tiempo) {

        if (pausado) {
            animacion = null;
            tiempoAnterior = null;
            return;
        }

        if (tiempoAnterior !== null) {
            const diferencia = Math.min(
                (tiempo - tiempoAnterior) / 1000,
                0.05
            );

            posicion += velocidad * diferencia;

            if (posicion >= anchoOriginal) {
                posicion -= anchoOriginal;
            }

            lista.style.transform = `translateX(-${posicion}px)`;
        }

        tiempoAnterior = tiempo;

        animacion = requestAnimationFrame(moverCarrusel);
    }

    function iniciar() {
        if (!animacion && !pausado) {
            animacion = requestAnimationFrame(moverCarrusel);
        }
    }

    function detener() {
        pausado = true;

        if (animacion) {
            cancelAnimationFrame(animacion);
            animacion = null;
        }

        tiempoAnterior = null;
    }

    function reanudar() {
        pausado = false;
        iniciar();
    }

    // 7. Pausar cuando el cursor está sobre el carrusel
    carrusel.addEventListener('mouseenter', detener);
    carrusel.addEventListener('mouseleave', reanudar);

    // 8. Pausar al tocar desde un dispositivo móvil
    carrusel.addEventListener('touchstart', detener, {
        passive: true
    });

    carrusel.addEventListener('touchend', reanudar, {
        passive: true
    });

    // 9. Respetar movimiento reducido
    const movimientoReducido = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    if (movimientoReducido.matches) return;

    // 10. Iniciar cuando las tarjetas estén listas
    function prepararCarrusel() {
        anchoOriginal = calcularAnchoOriginal();

        if (anchoOriginal <= 0) {
            console.error('No se pudo calcular el ancho del carrusel.');
            return;
        }

        iniciar();
    }

    prepararCarrusel();

    window.addEventListener('resize', () => {
        anchoOriginal = calcularAnchoOriginal();
        posicion = posicion % anchoOriginal;
        lista.style.transform = `translateX(-${posicion}px)`;
    });

});
