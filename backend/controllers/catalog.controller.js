const Catalog = require('../services/catalog.service');
const { responder } = require('../utils/http');

exports.listar = responder(async req => {
    req.res.set('Cache-Control', 'no-store');

    return await Catalog.listar();
});