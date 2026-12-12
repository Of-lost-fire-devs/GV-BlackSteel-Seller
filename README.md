# G.Ventas · BlackSteel Seller

Un servidor Express renderiza las vistas EJS de `backend/views/` y sirve el CSS y JS de `frontend/`. Las dependencias están en la raíz del repositorio y no se versiona `node_modules/`.

## Arranque local

```sh
npm ci
npm test
npm start
```

Abrí http://localhost:3001. Para desplegar, usá la raíz del repositorio, `npm ci --omit=dev` para instalar y `npm start` para arrancar. El servidor toma `PORT` del entorno cuando está definido.

## Estado

El catálogo usa datos y stock de muestra. El presupuesto se guarda en el navegador y se muestra en Contacto; el envío no está habilitado. El acceso, registro y recuperación están deshabilitados hasta conectar un proveedor de autenticación. No se conectó una base de datos ni se verificó un despliegue público.
