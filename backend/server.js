const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

// Importar rutas
const pageRoutes = require('./routes/page.routes');

// Configuración EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend'), {
    index: false
}));

// Rutas
app.use('/', pageRoutes);

// Iniciar servidor
const server = app.listen(PORT, () => {
    console.log(`BlackSteel Seller funcionando en http://localhost:${server.address().port}`);
});
