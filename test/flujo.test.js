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
    t.after(async () => {
        try {
            await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
            await db.query('DELETE FROM usuarios WHERE usuario = $1', [usuario]);
        } finally {
            await db.end();
        }
    });
    await once(server, 'listening');

    let cookie = '';
    const pedir = async (ruta, datos) => {
        const respuesta = await fetch('http://127.0.0.1:' + server.address().port + ruta, {
            redirect: 'manual', headers: { Cookie: cookie },
            ...(datos && { method: 'POST', body: new URLSearchParams(datos) })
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
            await respuesta.text();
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
});
