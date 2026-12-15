const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const { once } = require('node:events');
const { test } = require('node:test');

test('páginas públicas y sesión con PostgreSQL', async t => {
    assert.ok(process.env.TEST_DATABASE_URL, 'Configurá TEST_DATABASE_URL con una base de prueba inicializada.');
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
    process.env.SESSION_SECRET = randomBytes(32).toString('hex');
    const app = require('../backend/server');
    const db = require('../backend/config/database');
    const server = app.listen(0, '127.0.0.1');
    const usuario = 'prueba_' + randomBytes(5).toString('hex');
    const codigo = usuario.toUpperCase();
    let categoria, marca;
    t.after(async () => {
        try {
            await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
            await db.query('DELETE FROM productos WHERE codigo = $1', [codigo]);
            if (categoria) await db.query('DELETE FROM categorias WHERE id = $1', [categoria]);
            if (marca) await db.query('DELETE FROM marcas WHERE id = $1', [marca]);
            await db.query('DELETE FROM usuarios WHERE usuario = $1', [usuario]);
        } finally {
            await db.end();
        }
    });
    await once(server, 'listening');

    let cookie = '';
    const pedir = async (ruta, datos, metodo = 'POST') => {
        const respuesta = await fetch('http://127.0.0.1:' + server.address().port + ruta, {
            redirect: 'manual', headers: { Cookie: cookie },
            ...(datos && { method: metodo, body: new URLSearchParams(datos) })
        });
        const nueva = respuesta.headers.get('set-cookie');
        if (nueva) cookie = nueva.split(';')[0];
        return respuesta;
    };
    const csrf = html => {
        const token = html.match(/name="_csrf" value="([0-9a-f]+)"/)?.[1];
        assert.ok(token, 'Falta el token en el formulario');
        return token;
    };
    const password = 'Prueba-' + randomBytes(12).toString('hex');
    const email = usuario + '@example.test';

    await t.test('renderiza las cinco páginas públicas', async () => {
        for (const ruta of ['/', '/catalogo', '/presupuesto', '/contacto', '/servicios']) {
            const respuesta = await pedir(ruta);
            assert.equal(respuesta.status, 200, ruta);
            if (ruta === '/catalogo') assert.match(await respuesta.text(), /Catálogo de demostración/);
            else await respuesta.text();
        }
    });
    await t.test('crea un usuario y mantiene la sesión en Contacto', async () => {
        const _csrf = csrf(await (await pedir('/registro')).text());
        const respuesta = await pedir('/registro', { _csrf, nombre: 'Cliente de prueba',
            usuario, email, password, confirmarPassword: password });
        assert.equal(respuesta.status, 302);
        assert.match(await (await pedir('/contacto')).text(), /data-registrado="true"/);
        const { rows } = await db.query('SELECT password_hash FROM usuarios WHERE usuario = $1', [usuario]);
        assert.match(rows[0].password_hash, /^\$2[aby]\$/);
        assert.notEqual(rows[0].password_hash, password);
    });
    await t.test('permite el panel del cliente y protege la administración', async () => {
        const panel = await pedir('/mi-cuenta');
        assert.equal(panel.status, 200);
        assert.equal(panel.headers.get('cache-control'), 'no-store');
        assert.equal((await pedir('/admin/productos')).status, 403);
    });
    await t.test('cierra sesión y permite volver con correo o usuario', async () => {
        for (const identificador of [email, usuario]) {
            const pagina = await (await pedir('/')).text();
            assert.match(pagina, /Cerrar sesión/);
            assert.equal((await pedir('/logout', { _csrf: csrf(pagina) })).status, 302);
            assert.match(await (await pedir('/contacto')).text(), /data-registrado="false"/);
            const _csrf = csrf(await (await pedir('/login')).text());
            assert.equal((await pedir('/login', { _csrf, identificador, password })).status, 302);
        }
        const pagina = await (await pedir('/')).text();
        assert.equal((await pedir('/logout', { _csrf: csrf(pagina) })).status, 302);
        assert.match(await (await pedir('/contacto')).text(), /data-registrado="false"/);
    });
    await t.test('admin: productos e inventario, con control de sesión y CSRF', async () => {
        assert.equal((await pedir('/admin')).headers.get('location'), '/login');
        await db.query("UPDATE usuarios SET rol = 'admin' WHERE usuario = $1", [usuario]);
        const login = await pedir('/login', { _csrf: csrf(await (await pedir('/login')).text()),
            identificador: usuario, password });
        assert.equal(login.headers.get('location'), '/admin');
        assert.equal((await pedir('/admin')).status, 200);
        const pagina = await pedir('/admin/productos');
        assert.equal(pagina.status, 200);
        assert.equal(pagina.headers.get('cache-control'), 'no-store');
        const _csrf = csrf(await pagina.text());
        assert.equal((await pedir('/admin/api/productos', {})).status, 403);

        const api = '/admin/api/';
        const nuevaClasificacion = async tipo => {
            const respuesta = await pedir(api + 'clasificaciones/' + tipo, { _csrf, nombre: usuario });
            assert.equal(respuesta.status, 201);
            return (await respuesta.json()).datos.id;
        };
        categoria = await nuevaClasificacion('categorias');
        marca = await nuevaClasificacion('marcas');
        const datos = { _csrf, codigo, nombre: 'Repuesto de prueba', categoria_id: categoria,
            marca_id: marca, precio: '25.10', stock: 4 };
        const nuevo = await pedir(api + 'productos', datos);
        assert.equal(nuevo.status, 201);
        const producto = (await nuevo.json()).datos;
        const ruta = api + 'productos/' + producto.id;
        assert.equal((await pedir(ruta, { ...datos, nombre: 'Repuesto editado' }, 'PUT')).status, 200);
        const inv = api + 'inventario/' + producto.id;
        assert.equal((await pedir(inv, { _csrf, tipo: 'salida', cantidad: 5 })).status, 409);
        const cambio = await pedir(inv, { _csrf, tipo: 'salida', cantidad: 2 });
        assert.equal(cambio.status, 200);
        assert.equal((await cambio.json()).datos.stock, 2);
        assert.equal((await pedir(ruta + '/estado', { _csrf, activo: false }, 'PATCH')).status, 200);
        assert.equal((await pedir(ruta, { _csrf }, 'DELETE')).status, 200);
        assert.equal((await pedir(ruta)).status, 404);
    });
});
