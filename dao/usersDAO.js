const pool = require('../db/database');

async function getUserByUsername(username) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE username = ?', [username]);
    return rows[0]; 
}


async function createUser(username, password, rol) {
    const [result] = await pool.query(
        "INSERT INTO usuarios (username, password, rol) VALUES (?, ?, ?)",
        [username, password, rol]
    );
    return result;
}

// Actualiza el module.exports para incluir la nueva función
module.exports = { getUserByUsername, createUser };
