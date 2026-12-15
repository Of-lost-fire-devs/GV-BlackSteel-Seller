const db = require('../config/database');

exports.listar = async () => {
    const { rows } = await db.query(`
        SELECT id, marca, modelo
        FROM vehiculos
        ORDER BY marca, modelo
    `);
    return rows;
};

exports.buscarPorId = async id => {
    const { rows } = await db.query(
        'SELECT * FROM vehiculos WHERE id = $1', [id]
    );
    return rows[0];
};

exports.crear = async ({ marca, modelo }) => {
    const { rows } = await db.query(`
        INSERT INTO vehiculos (marca, modelo)
        VALUES ($1, $2)
        RETURNING *
    `, [marca, modelo]);

    return rows[0];
};

exports.actualizar = async (id, { marca, modelo }) => {
    const { rows } = await db.query(`
        UPDATE vehiculos
        SET marca = $2, modelo = $3
        WHERE id = $1
        RETURNING *
    `, [id, marca, modelo]);

    return rows[0];
};