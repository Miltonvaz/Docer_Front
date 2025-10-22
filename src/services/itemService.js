const { getPool } = require('../db');

const getAllItems = async () => {
    const pool = getPool();
    const result = await pool.query('SELECT * FROM person ORDER BY id');
    return result.rows;
};

const createItem = async (name, description) => {
    const pool = getPool();
    const result = await pool.query(
        'INSERT INTO person (name, description) VALUES ($1, $2) RETURNING *',
        [name, description]
    );
    return result.rows[0];
};

const getItemById = async (id) => {
    const pool = getPool();
    const result = await pool.query('SELECT * FROM person WHERE id = $1', [id]);
    return result.rows[0];
};

const updateItem = async (id, name, description) => {
    const pool = getPool();
    const result = await pool.query(
        'UPDATE person SET name = $1, description = $2 WHERE id = $3 RETURNING *',
        [name, description, id]
    );
    return result.rows[0];
};

const deleteItem = async (id) => {
    const pool = getPool();
    await pool.query('DELETE FROM person WHERE id = $1', [id]);
    return { message: 'Item deleted successfully' };
};

module.exports = {
    getAllItems,
    createItem,
    getItemById,
    updateItem,
    deleteItem,
};
