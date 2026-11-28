// Página de inicio
exports.inicio = (req, res) => {
    res.render('pages/inicio');
};

// Catálogo
exports.catalogo = (req, res) => {
    res.render('pages/catalogo');
};

// Presupuestos
exports.presupuesto = (req, res) => {
    res.render('pages/presupuesto');
};

// Contacto
exports.contacto = (req, res) => {
    res.render('pages/contacto');
};

// Login
exports.login = (req, res) => {
    res.render('pages/login');
};

// Servicios
exports.servicios = (req, res) => {
    res.render('pages/servicios');
};