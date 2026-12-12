document.addEventListener('DOMContentLoaded', () => {
    const $ = id => document.getElementById(id);
    const form = $('contactoForm');
    const boton = $('enviarSolicitud');
    const estado = $('contactoEstado');
    const whatsapp = $('enviarWhatsapp');

    const moneda = new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 0
    });

    const precio = valor => {
        const n = typeof valor === 'number' ? valor :
            Number(String(valor ?? '').replace(/[^\d,.-]/g, '')
                .replace(/\./g, '').replace(',', '.'));

        return Number.isFinite(n) ? Math.max(0, n) : 0;
    };

    let presupuesto = [];

    try {
        const datos = JSON.parse(localStorage.getItem('presupuesto'));

        if (Array.isArray(datos)) {
            presupuesto = datos.filter(p =>
                p?.codigo && Number.isInteger(Number(p.cantidad))
                && Number(p.cantidad) > 0
            );
        }
    } catch (error) {
        console.error('Error al recuperar el presupuesto:', error);
    }

    const hayProductos = presupuesto.length > 0;
    let total = 0, unidades = 0;

    const fragmento = document.createDocumentFragment();

    presupuesto.forEach(p => {
        const cantidad = Number(p.cantidad);
        const subtotal = precio(p.precio) * cantidad;

        total += subtotal;
        unidades += cantidad;

        const fila = document.createElement('div');
        fila.className = 'contacto-producto';
        fila.innerHTML = '<div><h3></h3><p></p></div><strong></strong>';

        fila.querySelector('h3').textContent = p.nombre;
        fila.querySelector('p').textContent =
            `${p.codigo} · Cantidad: ${cantidad}`;
        fila.querySelector('strong').textContent =
            moneda.format(subtotal);

        fragmento.appendChild(fila);
    });

    $('contactoProductos').replaceChildren(fragmento);
    $('contactoTotal').textContent = moneda.format(total);
    $('contactoCantidad').textContent =
        `${presupuesto.length} productos · ${unidades} unidades`;

    $('presupuestoAdjunto').hidden = !hayProductos;
    $('contactoSinPresupuesto').hidden = hayProductos;

    boton.disabled = false;

    form.addEventListener('submit', e => {
        e.preventDefault();

        if (!hayProductos) {
            estado.textContent =
                'Primero seleccioná los productos que querés presupuestar.';
            return;
        }

        const datos = Object.fromEntries(new FormData(form));

        const solicitud = {
            tipo: 'presupuesto',
            cliente: form.dataset.registrado === 'true' ? null : {
                nombre: datos.nombre?.trim(),
                email: datos.email?.trim(),
                telefono: datos.telefono?.trim()
            },
            mensaje: datos.mensaje?.trim() || '',
            productos: presupuesto.map(p => ({
                codigo: p.codigo,
                cantidad: Number(p.cantidad)
            }))
        };

        estado.textContent =
            'El envío todavía no está habilitado. Tu presupuesto sigue guardado.';
    });

    whatsapp?.addEventListener('click', () => {
        estado.textContent = hayProductos
            ? 'El envío por WhatsApp todavía no está habilitado.'
            : 'Primero seleccioná los productos de tu presupuesto.';
    });
});