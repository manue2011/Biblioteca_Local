const pool = require('../db/database');

async function searchBooks(text, limit, offset) {
    const searchQuery = `%${text}%`;
    const [rows] = await pool.query(
        'SELECT * FROM libros WHERE titulo LIKE ? OR autor LIKE ? LIMIT ? OFFSET ?',
        [searchQuery, searchQuery, limit, offset]
    );
    return rows;
}

async function countBooks(text) {
    const searchQuery = `%${text}%`;
    const [rows] = await pool.query(
        'SELECT COUNT(*) as total FROM libros WHERE titulo LIKE ? OR autor LIKE ?',
        [searchQuery, searchQuery]
    );
    return rows[0].total;
}

async function createBook(titulo, autor) {
    const [result] = await pool.query(
        'INSERT INTO libros (titulo, autor) VALUES (?, ?)',
        [titulo, autor]
    );
    return result;
}

// Actualiza el export
module.exports = { searchBooks, countBooks, createBook };