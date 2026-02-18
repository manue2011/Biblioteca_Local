const booksDAO = require('../dao/booksDAO');

async function searchLocalBooks(req, res) {
    try {
        const text = req.query.q || '';
        const page = parseInt(req.query.page) || 1;
        const limit = 10; // Máximo 10 libros por página
        const offset = (page - 1) * limit;

        const books = await booksDAO.searchBooks(text, limit, offset);
        const totalBooks = await booksDAO.countBooks(text);
        const totalPages = Math.ceil(totalBooks / limit);

        res.json({
            success: true,
            data: books,
            currentPage: page,
            totalPages: totalPages
        });
    } catch (error) {
        res.status(500).json({ error: 'Error al buscar libros' });
    }
}



async function addBook(req, res) {
    const { titulo, autor } = req.body;

    if (!titulo || !autor) {
        return res.status(400).json({ error: 'Título y autor son obligatorios' });
    }

    try {
        await booksDAO.createBook(titulo, autor);
        res.json({ success: true, message: 'Libro añadido correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al añadir el libro' });
    }
}

// Añade esta función al final del archivo
async function searchExternalBooks(req, res) {
    try {
        const text = req.query.q || '';
        const page = parseInt(req.query.page) || 1;
        const limit = 5; // Máximo de 5 libros por página 

        // Llamada a la API de OpenLibrary 
        const apiUrl = `https://openlibrary.org/search.json?q=${encodeURIComponent(text)}&page=${page}&limit=${limit}`;

        const response = await fetch(apiUrl);
        const data = await response.json();

        // Extraer y formatear título y autor
        const books = data.docs.map(book => ({
            titulo: book.title,
            autor: book.author_name ? book.author_name.join(', ') : 'Autor desconocido'
        }));

        const totalBooks = data.numFound;
        const totalPages = Math.ceil(totalBooks / limit);

        res.json({
            success: true,
            data: books,
            currentPage: page,
            totalPages: totalPages
        });
    } catch (error) {
        res.status(500).json({ error: 'Error al consultar la API externa' });
    }
}


module.exports = { searchLocalBooks, addBook, searchExternalBooks };




