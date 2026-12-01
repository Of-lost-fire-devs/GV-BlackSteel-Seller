// ==========================================
// ELEMENTOS DE LA PÁGINA DE PRESUPUESTOS
// ==========================================

const productosPresupuesto = document.getElementById('productosPresupuesto');
const presupuestoVacio = document.getElementById('presupuestoVacio');

// ==========================================
// RECUPERAR PRODUCTOS GUARDADOS
// ==========================================

let presupuesto = JSON.parse(
    localStorage.getItem('presupuesto')
) || [];

// ==========================================
// MOSTRAR PRODUCTOS
// ==========================================



function mostrarPresupuesto() {

    productosPresupuesto.innerHTML = '';

    if (presupuesto.length === 0) {
        productosPresupuesto.innerHTML =
            '<p>Todavía no seleccionaste ningún producto.</p>';
        return;
    }

    let totalGeneral = 0;

    presupuesto.forEach(producto => {

        const articulo = document.createElement('article');
        articulo.classList.add('presupuesto-producto');

        const precioUnitario = convertirPrecio(producto.precio);
        const cantidad = Number(producto.cantidad) || 1;
        const subtotal = precioUnitario * cantidad;

        totalGeneral += subtotal;

        articulo.innerHTML = `
            <h3>${producto.nombre}</h3>

            <p>Código: ${producto.codigo}</p>
            <p>Marca: ${producto.marca}</p>
            <p>Precio unitario: ${formatearPrecio(precioUnitario)}</p>

            <div class="cantidad-controles">
                <button type="button"
                    data-accion="restar"
                    data-codigo="${producto.codigo}">
                    -
                </button>

                <span>Cantidad: ${cantidad}</span>

                <button type="button"
                    data-accion="sumar"
                    data-codigo="${producto.codigo}">
                    +
                </button>
            </div>

            <p class="presupuesto-subtotal">
                Subtotal: ${formatearPrecio(subtotal)}
            </p>

            <button type="button"
                class="eliminar-producto"
                data-accion="eliminar"
                data-codigo="${producto.codigo}">
                Eliminar producto
            </button>
        `;

        productosPresupuesto.appendChild(articulo);
    });

    const total = document.createElement('div');
    total.classList.add('presupuesto-total');

    total.innerHTML = `
        <h2>Total del presupuesto</h2>
        <p>${formatearPrecio(totalGeneral)}</p>
    `;

    productosPresupuesto.appendChild(total);
}

// ==========================================
// MODIFICAR Y ELIMINAR PRODUCTOS
// ==========================================

productosPresupuesto.addEventListener('click', (evento) => {

    const boton = evento.target.closest('button[data-accion]');

    if (!boton) return;

    const codigo = boton.dataset.codigo;
    const accion = boton.dataset.accion;

    const producto = presupuesto.find(
        item => item.codigo === codigo
    );

    if (!producto) return;

    if (accion === 'sumar') {
        producto.cantidad++;
    }

    if (accion === 'restar') {
        if (producto.cantidad > 1) {
            producto.cantidad--;
        }
    }

    if (accion === 'eliminar') {
        presupuesto = presupuesto.filter(
            item => item.codigo !== codigo
        );
    }

    localStorage.setItem(
        'presupuesto',
        JSON.stringify(presupuesto)
    );

    mostrarPresupuesto();
});



// ==========================================
// CONVERTIR PRECIOS A NÚMEROS
// ==========================================

function convertirPrecio(precio) {
    return Number(
        String(precio)
            .replace(/[^\d,-]/g, '')
            .replace(/\./g, '')
            .replace(',', '.')
    ) || 0;
}

// ==========================================
// FORMATEAR PRECIOS EN PESOS ARGENTINOS
// ==========================================

function formatearPrecio(precio) {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 2
    }).format(precio);
}

// ==========================================
// INICIALIZAR
// ==========================================

mostrarPresupuesto();