const db = require('../config/database');

exports.dashboard = async (req, res) => {
    const [{ rows: [datos] }, { rows: solicitudes }] = await Promise.all([
        db.query(`
            SELECT
                (SELECT COUNT(*) FROM productos
                    WHERE activo = TRUE) AS productos,

                (SELECT COUNT(*) FROM usuarios
                    WHERE rol = 'cliente' AND activo = TRUE) AS clientes,

                (SELECT COUNT(*) FROM presupuestos p
                    JOIN estados_presupuesto e ON e.id = p.estado_id
                    WHERE e.codigo = 'pendiente') AS pendientes,

                (SELECT COUNT(DISTINCT presupuesto_id)
                    FROM respuestas) AS respondidos,

                (SELECT COUNT(*) FROM notificaciones
                    WHERE usuario_id = $1 AND leida = FALSE) AS notificaciones
        `, [req.usuario.id]),

        db.query(`
            SELECT
                p.id,
                COALESCE(u.usuario, p.nombre_invitado) AS cliente,
                CASE WHEN p.usuario_id IS NULL
                    THEN 'Invitado' ELSE 'Registrado'
                END AS tipo,
                e.nombre AS estado,
                e.codigo AS estado_codigo,
                p.creado_en
            FROM presupuestos p
            LEFT JOIN usuarios u ON u.id = p.usuario_id
            JOIN estados_presupuesto e ON e.id = p.estado_id
            ORDER BY p.creado_en DESC, p.id DESC
            LIMIT 10
        `)
    ]);

    const panel = {
        inicio: '/admin',
        etiqueta: 'ADMIN',
        grupo: 'ADMINISTRACIÓN',
        titulo: 'Panel administrativo',
        activo: 'dashboard',
        notificaciones: Number(datos.notificaciones),

        menu: [
            { id: 'dashboard', nombre: 'Dashboard', icono: '▦', url: '/admin' },
            { nombre: 'Presupuestos', icono: '📋' },
            { id: 'productos', nombre: 'Productos', icono: '📦', url: '/admin/productos' },
            { nombre: 'Categorías', icono: '▤' },
            { nombre: 'Marcas y modelos', icono: '🏷️' },
            { nombre: 'Clientes', icono: '👥' },
            { nombre: 'Reparaciones', icono: '🔧' },
            { nombre: 'Mantenimientos', icono: '⚙️' },
            { nombre: 'Ventas', icono: '💰' },
            { nombre: 'Garantías', icono: '🛡️' },
            { nombre: 'Notificaciones', icono: '🔔' },
            { nombre: 'Configuración', icono: '⚙️' }
        ]
    };

    const tarjetas = [
        {
            titulo: 'Productos activos',
            valor: datos.productos,
            icono: '📦',
            color: 'celeste',
            descripcion: 'Productos activos en el inventario interno'
        },
        {
            titulo: 'Clientes registrados',
            valor: datos.clientes,
            icono: '👥',
            color: 'violeta',
            descripcion: 'Cuentas de clientes activas'
        },
        {
            titulo: 'Presupuestos pendientes',
            valor: datos.pendientes,
            icono: '⏳',
            color: 'amarillo',
            descripcion: 'Solicitudes pendientes de revisión'
        },
        {
            titulo: 'Presupuestos respondidos',
            valor: datos.respondidos,
            icono: '✓',
            color: 'verde',
            descripcion: 'Solicitudes con respuesta registrada'
        }
    ];

    res.render('admin/dashboard', {
        panel,
        tarjetas,
        solicitudes
    });
};

exports.productos = async (req, res) => {
    const { rows: [datos] } = await db.query(`
        SELECT COUNT(*) AS notificaciones
        FROM notificaciones
        WHERE usuario_id = $1 AND leida = FALSE
    `, [req.usuario.id]);

    const panel = {
        inicio: '/admin',
        etiqueta: 'ADMIN',
        grupo: 'ADMINISTRACIÓN',
        titulo: 'Gestión de productos',
        activo: 'productos',
        notificaciones: Number(datos.notificaciones),

        menu: [
            { id: 'dashboard', nombre: 'Dashboard', icono: '▦', url: '/admin' },
            { nombre: 'Presupuestos', icono: '📋' },
            { id: 'productos', nombre: 'Productos', icono: '📦', url: '/admin/productos' },
            { nombre: 'Categorías', icono: '▤' },
            { nombre: 'Marcas y modelos', icono: '🏷️' },
            { nombre: 'Clientes', icono: '👥' },
            { nombre: 'Reparaciones', icono: '🔧' },
            { nombre: 'Mantenimientos', icono: '⚙️' },
            { nombre: 'Ventas', icono: '💰' },
            { nombre: 'Garantías', icono: '🛡️' },
            { nombre: 'Notificaciones', icono: '🔔' },
            { nombre: 'Configuración', icono: '⚙️' }
        ]
    };

    res.render('admin/productos', { panel });
};