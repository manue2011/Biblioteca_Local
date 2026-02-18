const usersDAO = require('../dao/usersDAO');
const bcrypt = require('bcrypt');

async function login(req, res) {
    const { username, password } = req.body;

    try {
        const user = await usersDAO.getUserByUsername(username);
        if (!user) {
            return res.status(401).json({ error: 'Usuario no encontrado' });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ error: 'Contraseña incorrecta' });
        }

        // Si es correcto, devolvemos los datos para mostrar el saludo en el cliente
        res.json({ success: true, username: user.username, rol: user.rol });
    } catch (error) {
        res.status(500).json({ error: 'Error en el servidor' });
    }
}
async function register(req, res) {
    const { username, password, rol } = req.body;

    if (!username || !password || !rol) {
        return res.status(400).json({ error: 'Faltan datos' });
    }

    try {
        const existingUser = await usersDAO.getUserByUsername(username);
        if (existingUser) {
            return res.status(400).json({ error: 'El usuario ya existe' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await usersDAO.createUser(username, hashedPassword, rol);

        res.json({ success: true, message: 'Usuario registrado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar usuario' });
    }
}


module.exports = { login, register };
