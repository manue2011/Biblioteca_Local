CREATE DATABASE IF NOT EXISTS biblioteca_local;
USE biblioteca_local;

-- Crear la tabla de usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol ENUM('administrador', 'normal') NOT NULL
);

-- Crear la tabla de libros
CREATE TABLE libros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    autor VARCHAR(255) NOT NULL
);

-- Llenar la tabla de libros con algunos datos de prueba
INSERT INTO libros (titulo, autor) VALUES
('Don Quijote de la Mancha', 'Miguel de Cervantes'),
('Cien años de soledad', 'Gabriel García Márquez'),
('1984', 'George Orwell'),
('Fahrenheit 451', 'Ray Bradbury'),
('El Señor de los Anillos', 'J.R.R. Tolkien'),
('Orgullo y Prejuicio', 'Jane Austen'),
('Dune', 'Frank Herbert'),
('Crónica de una muerte anunciada', 'Gabriel García Márquez'),
('Un mundo feliz', 'Aldous Huxley'),
('El principito', 'Antoine de Saint-Exupéry'),
('Rayuela', 'Julio Cortázar'),
('Ficciones', 'Jorge Luis Borges');