const bcrypt = require('bcrypt');
const pool = require('../db/database');

async function createAdmin() {
    try {
        const username = 'admin';
        const password = '123456'; 
        
        // Encriptar la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insertar en la base de datos
        const [result] = await pool.query(
            "INSERT INTO usuarios (username, password, rol) VALUES (?, ?, 'administrador')",
            [username, hashedPassword]
        );

        console.log(' Usuario administrador creado con éxito. ID:', result.insertId);
    } catch (error) {
        console.error(' Error al crear el administrador:', error);
    } finally {
        process.exit(); // Cierra el script al terminar
    }
}

createAdmin();