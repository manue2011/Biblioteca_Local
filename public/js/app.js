document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('login-error');

    try {
        const response = await fetch('/api/users/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Mostrar saludo personalizado indicando el rol
            document.getElementById('greeting').innerText = `Bienvenido/a, tienes rol ${data.rol.charAt(0).toUpperCase() + data.rol.slice(1)}`;

            // Ocultar login y mostrar panel principal
            document.getElementById('login-section').style.display = 'none';
            document.getElementById('main-section').style.display = 'block';

            // Mostrar herramientas según el rol
            if (data.rol === 'administrador') {
                document.getElementById('admin-panel').style.display = 'block';
            } else {
                document.getElementById('user-panel').style.display = 'block';
            }
        } else {
            errorEl.innerText = data.error;
        }
    } catch (error) {
        errorEl.innerText = 'Error al conectar con el servidor';
    }
});
// Funcionalidad de registro (Solo Admin)
document.getElementById('register-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;
    const rol = document.getElementById('reg-rol').value;
    const msgEl = document.getElementById('reg-message');

    try {
        const response = await fetch('/api/users/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, rol })
        });

        const data = await response.json();

        if (response.ok) {
            msgEl.style.color = 'green';
            msgEl.innerText = data.message;
            document.getElementById('register-form').reset();
        } else {
            msgEl.style.color = 'red';
            msgEl.innerText = data.error;
        }
    } catch (error) {
        msgEl.style.color = 'red';
        msgEl.innerText = 'Error al conectar con el servidor';
    }
});
// Funcionalidad de Búsqueda de Libros (Admin)
let adminCurrentPage = 1;
let adminCurrentQuery = '';

async function fetchAdminBooks(page = 1, query = '') {
    try {
        const response = await fetch(`/api/books/search?q=${query}&page=${page}`);
        const data = await response.json();

        if (response.ok) {
            const listEl = document.getElementById('admin-books-list');
            listEl.innerHTML = ''; // Limpiar lista anterior

            data.data.forEach(book => {
                const li = document.createElement('li');
                li.innerText = `${book.titulo} - ${book.autor}`;
                listEl.appendChild(li);
            });

            // Actualizar controles de paginación
            document.getElementById('admin-page-info').innerText = `Página ${data.currentPage} de ${data.totalPages || 1}`;
            document.getElementById('admin-prev-btn').disabled = data.currentPage <= 1;
            document.getElementById('admin-next-btn').disabled = data.currentPage >= data.totalPages || data.totalPages === 0;

            adminCurrentPage = data.currentPage;
        }
    } catch (error) {
        console.error('Error al buscar libros:', error);
    }
}

// Eventos de botones
document.getElementById('admin-search-btn')?.addEventListener('click', () => {
    adminCurrentQuery = document.getElementById('admin-search-input').value;
    fetchAdminBooks(1, adminCurrentQuery);
});

document.getElementById('admin-prev-btn')?.addEventListener('click', () => {
    if (adminCurrentPage > 1) fetchAdminBooks(adminCurrentPage - 1, adminCurrentQuery);
});

document.getElementById('admin-next-btn')?.addEventListener('click', () => {
    fetchAdminBooks(adminCurrentPage + 1, adminCurrentQuery);
});


// Funcionalidad para Añadir Libros (Admin)
document.getElementById('add-book-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const titulo = document.getElementById('book-title').value;
    const autor = document.getElementById('book-author').value;
    const msgEl = document.getElementById('add-book-message');

    try {
        const response = await fetch('/api/books/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo, autor })
        });

        const data = await response.json();

        if (response.ok) {
            msgEl.style.color = 'green';
            msgEl.innerText = data.message;
            document.getElementById('add-book-form').reset();

            // Recargar la lista de libros automáticamente para ver el nuevo
            fetchAdminBooks(1, '');
        } else {
            msgEl.style.color = 'red';
            msgEl.innerText = data.error;
        }
    } catch (error) {
        msgEl.style.color = 'red';
        msgEl.innerText = 'Error al conectar con el servidor';
    }
});


// Funcionalidad de Búsqueda de Libros (Usuario Normal)
let userCurrentPage = 1;
let userCurrentQuery = '';

async function fetchExternalBooks(page = 1, query = '') {
    if (!query) return; // OpenLibrary requiere un término de búsqueda
    
    try {
        const listEl = document.getElementById('user-books-list');
        listEl.innerHTML = '<li>Buscando en OpenLibrary...</li>';

        const response = await fetch(`/api/books/external-search?q=${query}&page=${page}`);
        const data = await response.json();

        if (response.ok) {
            listEl.innerHTML = '';
            
            if (data.data.length === 0) {
                listEl.innerHTML = '<li>No se encontraron resultados.</li>';
            } else {
                data.data.forEach(book => {
                    const li = document.createElement('li');
                    li.innerText = `${book.titulo} - ${book.autor}`;
                    listEl.appendChild(li);
                });
            }

            document.getElementById('user-page-info').innerText = `Página ${data.currentPage} de ${data.totalPages || 1}`;
            document.getElementById('user-prev-btn').disabled = data.currentPage <= 1;
            document.getElementById('user-next-btn').disabled = data.currentPage >= data.totalPages || data.totalPages === 0;
            
            userCurrentPage = data.currentPage;
        }
    } catch (error) {
        console.error('Error al buscar libros externos:', error);
    }
}

// Eventos del usuario normal
document.getElementById('user-search-btn')?.addEventListener('click', () => {
    userCurrentQuery = document.getElementById('user-search-input').value;
    fetchExternalBooks(1, userCurrentQuery);
});

document.getElementById('user-prev-btn')?.addEventListener('click', () => {
    if (userCurrentPage > 1) fetchExternalBooks(userCurrentPage - 1, userCurrentQuery);
});

document.getElementById('user-next-btn')?.addEventListener('click', () => {
    fetchExternalBooks(userCurrentPage + 1, userCurrentQuery);
});

// Botón para cerrar sesión reiniciando la vista
document.getElementById('logout-btn').addEventListener('click', () => {
    location.reload();
});