const express = require('express');
const cors = require('cors');
const pool = require('./db');
const app = express();

app.use(cors({
  origin: 'http://localhost:4200'
}));
app.use(express.json());



app.get('/productos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM productos');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

app.post('/productos', async (req, res) => {
  try {
    const { nombre, precio } = req.body;
    const result = await pool.query(
      'INSERT INTO productos(nombre, precio) VALUES($1, $2) RETURNING *',
      [nombre, precio]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al insertar producto' });
  }
});



app.post('/login', async (req, res) => {
  const { correo, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM usuarios WHERE correo = $1 AND password = $2',
      [correo, password]
    );

    if (result.rows.length > 0) {
      res.json({ success: true, user: result.rows[0] });
    } else {
      res.json({ success: false, message: 'Credenciales incorrectas' });
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error en login' });
  }
});



app.listen(3000, '0.0.0.0', () => {
  console.log('Servidor en http://127.0.0.1:3000');
});