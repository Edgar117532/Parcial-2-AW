CREATE TABLE productos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100),
  precio NUMERIC
);

INSERT INTO productos (nombre, precio)
VALUES
('Laptop', 5000),
('Mouse', 50),
('Teclado', 150),
('Monitor', 1200);

SELECT * FROM productos;

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(50),
  apellido VARCHAR(50),
  edad INT,
  correo VARCHAR(100),
  telefono VARCHAR(20),
  password VARCHAR(100)
);

INSERT INTO usuarios (nombre, apellido, edad, correo, telefono, password) VALUES
('Juan', 'Pérez', 30, 'juan.perez@example.com', '555-1234', 'password123'),
('María', 'Gómez', 25, 'maria.gomez@example.com', '555-5678', 'securepass456'),
('Carlos', 'López', 40, 'carlos.lopez@example.com', '555-9012', 'mypassword789');

SELECT * FROM usuarios;
