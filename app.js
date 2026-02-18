const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sirve los archivos de la carpeta public (html, js cliente)
app.use(express.static(path.join(__dirname, 'public')));

//  importaremos las rutas
const usersRoutes = require('./routes/usersRoutes');
app.use('/api/users', usersRoutes);

const booksRoutes = require('./routes/booksRoutes');
app.use('/api/books', booksRoutes);


app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});