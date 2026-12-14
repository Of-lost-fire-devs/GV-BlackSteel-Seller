# G.Ventas · BlackSteel Seller

Express sirve las páginas EJS y los archivos de `frontend/` desde un único proceso. El acceso, registro y cierre de sesión usan PostgreSQL.

## Arranque local

1. Con Node.js 24, instalá las dependencias con `npm ci`.
2. Copiá `.env.example` a `.env`. Completá la conexión a PostgreSQL y generá un secreto con `node -p "require('node:crypto').randomBytes(32).toString('hex')"`.
3. Usá una base **nueva**. Aplicá `database/schema.sql` una sola vez y después `database/seed.sql`. Con psql: `psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f database/schema.sql -f database/seed.sql` (definí antes esa variable en la terminal).
4. Ejecutá `npm start` y abrí http://localhost:3001.

Para probar el recorrido, usá otra base PostgreSQL descartable inicializada con el mismo esquema: `TEST_DATABASE_URL=postgresql://… npm test`. La prueba crea y elimina un usuario ficticio.

Para desplegar, usá la raíz del repositorio, `npm ci --omit=dev` y `npm start`. Configurá `PORT`, `SESSION_SECRET`, la conexión a PostgreSQL y HTTPS. Si HTTPS se termina en un proxy administrado, configurá `TRUST_PROXY_HOPS` solo después de confirmar la topología; no lo actives si la app también recibe conexiones directas.

El catálogo sigue usando datos de muestra. WhatsApp y el envío de presupuestos siguen deshabilitados. Google y la recuperación por correo todavía no están conectados.
