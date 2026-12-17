document.addEventListener('DOMContentLoaded', () => {

    const $ = id => document.getElementById(id);

    const form = $('contactoForm');
    const boton = $('enviarSolicitud');
    const estado = $('contactoEstado');
    const whatsapp = $('enviarWhatsapp');

    const csrf = document.querySelector(
        'meta[name="csrf-token"]'
    )?.content;

    let presupuesto = [];
    let enviando = false;
    let enviado = false;

    const textoBoton = boton.textContent;

    // =====================================
    // FORMATO DE PRECIOS
    // =====================================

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

    // =====================================
    // RECUPERAR PRESUPUESTO
    // =====================================

    try {
        const datos = JSON.parse(
            localStorage.getItem('presupuesto')
        );

        if (Array.isArray(datos)) {
            presupuesto = datos.filter(p =>
                p?.codigo &&
                Number.isInteger(Number(p.cantidad)) &&
                Number(p.cantidad) > 0
            );
        }

    } catch (error) {
        console.error('Error al recuperar el presupuesto:', error);
    }

    // =====================================
    // MOSTRAR PRODUCTOS
    // =====================================

    function renderizarPresupuesto() {

        const hayProductos = presupuesto.length > 0;

        let total = 0;
        let unidades = 0;

        const fragmento = document.createDocumentFragment();

        presupuesto.forEach(p => {

            const cantidad = Number(p.cantidad);
            const subtotal = precio(p.precio) * cantidad;

            total += subtotal;
            unidades += cantidad;

            const fila = document.createElement('div');

            fila.className = 'contacto-producto';

            fila.innerHTML =
                '<div><h3></h3><p></p></div><strong></strong>';

            fila.querySelector('h3').textContent = p.nombre;

            fila.querySelector('p').textContent =
                `${p.codigo} · Cantidad: ${cantidad}`;

            fila.querySelector('strong').textContent =
                moneda.format(subtotal);

            fragmento.appendChild(fila);
        });

        $('contactoProductos').replaceChildren(fragmento);

        $('contactoTotal').textContent =
            moneda.format(total);

        $('contactoCantidad').textContent =
            `${presupuesto.length} productos · ${unidades} unidades`;

        $('presupuestoAdjunto').hidden = !hayProductos;

        $('contactoSinPresupuesto').hidden =
            hayProductos || enviado;
    }

    // =====================================
    // MENSAJES DEL FORMULARIO
    // =====================================

    function mostrarEstado(mensaje, error = false) {

        estado.textContent = mensaje;

        estado.style.color = error
            ? '#f87171'
            : '#4ade80';
    }

    function actualizarBoton() {

        boton.disabled = enviando || enviado || !csrf;

        boton.textContent = enviado
            ? 'Solicitud enviada ✓'
            : enviando
                ? 'Enviando solicitud...'
                : textoBoton;

        form.setAttribute('aria-busy', String(enviando));
    }

    // =====================================
    // ENVIAR SOLICITUD
    // =====================================

    form.addEventListener('submit', async e => {

        e.preventDefault();

        if (enviando || enviado) return;

        if (!presupuesto.length) {
            mostrarEstado(
                'Primero seleccioná los productos que querés presupuestar.',
                true
            );
            return;
        }

        if (!csrf) {
            mostrarEstado(
                'No se pudo verificar la sesión. Recargá la página.',
                true
            );
            return;
        }

        if (!form.reportValidity()) return;

        const datos = Object.fromEntries(new FormData(form));

        const solicitud = {

            _csrf: csrf,

            tipo: 'presupuesto',

            cliente: form.dataset.registrado === 'true'
                ? null
                : {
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

        enviando = true;

        actualizarBoton();

        estado.style.color = '#38bdf8';
        estado.textContent = 'Procesando tu solicitud...';

        try {

            const respuesta = await fetch('/api/presupuestos', {

                method: 'POST',

                credentials: 'same-origin',

                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },

                body: JSON.stringify(solicitud)
            });

            if (respuesta.status === 403) {
                throw new Error(
                    'La solicitud no está autorizada. Verificá tu sesión o recargá la página.'
                );
            }

            if (respuesta.status === 429) {
                throw new Error(
                    'Demasiadas solicitudes. Intentá nuevamente más tarde.'
                );
            }

            const resultado = await respuesta.json();

            if (!respuesta.ok || !resultado.ok) {
                throw new Error(
                    resultado.mensaje ||
                    'No se pudo registrar la solicitud.'
                );
            }

            // =====================================
            // SOLICITUD REGISTRADA CORRECTAMENTE
            // =====================================

            enviado = true;

            const numero = String(resultado.datos.id)
                .padStart(6, '0');

            let almacenamientoLimpio = true;

            try {
                localStorage.removeItem('presupuesto');

            } catch (error) {
                almacenamientoLimpio = false;
                console.error(
                    'No se pudo limpiar el presupuesto local:',
                    error
                );
            }

            presupuesto = [];

            form.reset();

            renderizarPresupuesto();

            mostrarEstado(
                `¡Solicitud #${numero} enviada correctamente! ` +
                'Nuestro equipo revisará tu presupuesto y te informará sobre su disponibilidad.' +
                (almacenamientoLimpio
                    ? ''
                    : ' La selección anterior podría seguir guardada en este navegador.')
            );

        } catch (error) {

            console.error('Error al enviar presupuesto:', error);

            const mensaje = error instanceof TypeError ||
                error instanceof SyntaxError
                ? 'No se pudo confirmar el envío. Tu selección sigue guardada. Verificá si la solicitud fue recibida antes de volver a enviarla.'
                : error.message;

            mostrarEstado(mensaje, true);

        } finally {

            enviando = false;

            actualizarBoton();
        }
    });

    // =====================================
    // CONTACTO POR WHATSAPP
    // =====================================

    whatsapp?.addEventListener('click', () => {

        if (enviando || enviado) return;

        mostrarEstado(
            presupuesto.length
                ? 'El envío por WhatsApp todavía no está habilitado.'
                : 'Primero seleccioná los productos de tu presupuesto.',
            true
        );
    });

    // =====================================
    // INICIALIZACIÓN
    // =====================================

    renderizarPresupuesto();

    actualizarBoton();

    if (!csrf) {
        mostrarEstado(
            'No se pudo verificar la sesión. Recargá la página.',
            true
        );
    }
});

