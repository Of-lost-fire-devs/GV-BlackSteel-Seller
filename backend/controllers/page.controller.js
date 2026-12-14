const render = pagina => (req, res) => res.render(`pages/${pagina}`);

exports.inicio = render('inicio');
exports.catalogo = render('catalogo');
exports.presupuesto = render('presupuesto');
exports.contacto = render('contacto');
exports.servicios = render('servicios');