app.get('/perfil/:id', async (req, res) => {
  const { id } = req.params;
  const result = await pool.query('SELECT * FROM usuarios WHERE id=$1', [id]);
  res.json(result.rows[0]);
});


app.put('/perfil/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, edad, correo, telefono } = req.body;

  const result = await pool.query(
    `UPDATE usuarios 
     SET nombre=$1, apellido=$2, edad=$3, correo=$4, telefono=$5
     WHERE id=$6 RETURNING *`,
    [nombre, apellido, edad, correo, telefono, id]
  );

  res.json(result.rows[0]);
});