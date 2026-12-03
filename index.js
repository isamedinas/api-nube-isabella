const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Endpoint 1: raíz - mensaje de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Backend de prueba corriendo correctamente',
    curso: 'Infraestructura y Cómputo en la Nube',
    hora_servidor: new Date().toISOString()
  });
});

// Endpoint 2: saludo personalizado 
app.get('/api/saludo/:nombre', (req, res) => {
  const { nombre } = req.params;
  res.json({
    mensaje: `Hola, ${nombre}! Bienvenido a la práctica de Node.js.`
  });
});

app.get('/api/version', (req, res) => {
  res.json({
    version: '3.0.0',
    autora: 'Isabella Medina Saiden',
    despliegue: 'Docker + GitHub Actions + Azure'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
