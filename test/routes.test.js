const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { test } = require('node:test');

test('el servidor arranca en el puerto del entorno y sirve las páginas', { timeout: 10000 }, async (t) => {
    const server = spawn(process.execPath, ['backend/server.js'], {
        env: { ...process.env, PORT: '0' },
        stdio: ['ignore', 'pipe', 'pipe']
    });
    t.after(() => server.kill());
    const base = await new Promise((resolve, reject) => {
        let output = '';
        server.stdout.on('data', chunk => {
            output += chunk;
            const port = output.match(/localhost:(\d+)\s/);
            if (port) {
                if (port[1] === '3001') return reject(new Error('El servidor no respetó PORT'));
                resolve('http://127.0.0.1:' + port[1]);
            }
        });
        server.once('error', reject);
        server.once('exit', code => reject(new Error('El servidor salió con código ' + code)));
    });

    for (const route of ['/', '/catalogo', '/presupuesto', '/contacto', '/login', '/servicios',
        '/contacto?tipo=presupuesto', '/css/pages/servicios.css', '/js/login.js',
        '/js/presupuesto.js', '/js/contacto.js']) {
        await t.test(route, async () => {
            const response = await fetch(base + route);
            assert.equal(response.status, 200);
            const body = await response.text();
            if (route === '/servicios') assert.match(body, /Herramientas para llevar tu negocio/);
            if (route.startsWith('/contacto')) {
                assert.match(body, /<form id="contactoForm" method="post"/);
                assert.match(body, /<button[^>]+id="enviarSolicitud"[^>]+disabled>/);
                assert.match(body, /id="presupuestoAdjunto"/);
            }
            if (route === '/login') {
                const forms = body.match(/<form\b[^>]*>/g) ?? [];
                assert.equal(forms.length, 3);
                assert.ok(forms.every(form => form.includes('method="post"')));
                const controls = body.match(/<input\b[^>]*>|<button\b[^>]*type="submit"[^>]*>/g) ?? [];
                assert.ok(controls.length > 3);
                assert.ok(controls.every(control => /\bdisabled\b/.test(control)));
            }
        });
    }
});
