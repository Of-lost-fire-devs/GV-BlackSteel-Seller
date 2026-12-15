const db = require('../config/database');

exports.dashboard = async (req, res) => {
    const id = req.usuario.id;

    const [{ rows: [datos] }, { rows: solicitudes }] = await Promise.all([
        db.query(`
            SELECT
                COUNT(*) AS presupuestos,

                COUNT(*) FILTER (
                    WHERE e.codigo IN ('pendiente', 'en_revision')
                ) AS pendientes,

                COUNT(*) FILTER (
                    WHERE EXISTS (
                        SELECT 1 FROM respuestas r
                        WHERE r.presupuesto_id = p.id
                    )
                ) AS respondidos,

                (SELECT COUNT(*) FROM notificaciones
                    WHERE usuario_id = $1 AND leida = FALSE) AS notificaciones

            FROM presupuestos p
            JOIN estados_presupuesto e ON e.id = p.estado_id
            WHERE p.usuario_id = $1
        `, [id]),

        db.query(`
            SELECT
                p.id,
                e.nombre AS estado,
                e.codigo AS estado_codigo,
                p.creado_en
            FROM presupuestos p
            JOIN estados_presupuesto e ON e.id = p.estado_id
            WHERE p.usuario_id = $1
            ORDER BY p.creado_en DESC, p.id DESC
            LIMIT 10
        `, [id])
    ]);

    const panel = {
        inicio: '/mi-cuenta',
        etiqueta: 'SELLER',
        grupo: 'MI CUENTA',
        titulo: 'Panel del cliente',
        activo: 'dashboard',
        notificaciones: Number(datos.notificaciones),

        menu: [
            { id: 'dashboard', nombre: 'Mi panel', icono: '▦', url: '/mi-cuenta' },
            { nombre: 'Mis presupuestos', icono: '📋' },
            { nombre: 'Mi garaje', icono: '🚗' },
            { nombre: 'Mis reparaciones', icono: '🔧' },
            { nombre: 'Mantenimientos', icono: '⚙️' },
            { nombre: 'Mis compras', icono: '🛒' },
            { nombre: 'Mis garantías', icono: '🛡️' },
            { nombre: 'Mis favoritos', icono: '♡' },
            { nombre: 'Notificaciones', icono: '🔔' },
            { nombre: 'Mis datos', icono: '👤' },
            { nombre: 'Seguridad', icono: '🔒' },
            { nombre: 'Catálogo', icono: '📦', url: '/catalogo' },
            { nombre: 'Contacto', icono: '💬', url: '/contacto' }
        ]
    };

    const tarjetas = [
        {
            titulo: 'Mis presupuestos',
            valor: datos.presupuestos,
            icono: '📋',
            color: 'celeste',
            descripcion: 'Total de solicitudes realizadas'
        },
        {
            titulo: 'Pendientes',
            valor: datos.pendientes,
            icono: '⏳',
            color: 'amarillo',
            descripcion: 'Solicitudes pendientes o en revisión'
        },
        {
            titulo: 'Respondidos',
            valor: datos.respondidos,
            icono: '✓',
            color: 'verde',
            descripcion: 'Solicitudes con respuesta registrada'
        },
        {
            titulo: 'Notificaciones',
            valor: datos.notificaciones,
            icono: '🔔',
            color: 'violeta',
            descripcion: 'Notificaciones sin leer'
        }
    ];

    res.render('client/dashboard', {
        panel,
        tarjetas,
        solicitudes
    });
};