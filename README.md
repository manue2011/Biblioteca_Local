# 📚 Aplicación de Gestión de Biblioteca Local

Esta es una aplicación web *full-stack* desarrollada como práctica académica para simular la gestión de una pequeña biblioteca local. Implementa una arquitectura MVC (Modelo-Vista-Controlador) y consume tanto una base de datos propia como una API pública externa.

## 🛠️ Tecnologías Utilizadas
* **Frontend:** HTML5, CSS3, JavaScript (Vanilla).
* **Backend:** Node.js, Express.
* **Base de Datos:** MySQL (mysql2).
* **Seguridad:** Bcrypt (encriptación de contraseñas).

## ✨ Características y Roles

El sistema cuenta con dos tipos de usuarios:

### 👑 Administrador
* Registro de nuevos usuarios (administradores o normales).
* Búsqueda por texto de libros en la base de datos MySQL local.
* Paginación de resultados locales (máximo 10 libros por página).
* Capacidad de añadir nuevos libros a la base de datos.

### 👤 Usuario Normal
* Búsqueda por texto de libros conectada a la API pública de OpenLibrary.
* Paginación de resultados externos (máximo 5 libros por página).

## 🚀 Instalación y Configuración Local

1. **Clonar el repositorio:**
   `git clone https://github.com/manue2011/Biblioteca_Local.git`
   `cd Biblioteca_Local`

2. **Instalar dependencias:**
   `npm install`

3. **Configurar la Base de Datos (XAMPP):**
   * Inicia el servicio MySQL en XAMPP.
   * Crea una base de datos llamada `biblioteca_local`.
   * Ejecuta el script SQL proporcionado en el código para crear las tablas `usuarios` y `libros`.
   * *Nota: La tabla de usuarios debe iniciar completamente vacía*.

4. **Crear el primer usuario Administrador:**
   Para cumplir con el requisito de inicio sin usuarios, ejecuta el script independiente:
   `node scripts/setupAdmin.js`
   *(Esto creará el usuario `admin` con la contraseña `123456`)*.

5. **Iniciar el servidor:**
   `node app.js`
   La aplicación estará disponible en `http://localhost:3000`.