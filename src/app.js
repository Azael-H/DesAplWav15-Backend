const express = require('express');
const cors = require('cors');
const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');
const categoriesRouter = require('./routes/categories');

const app = express();

// Configuración de CORS:
// FRONTEND_URL puede contener uno o varios orígenes separados por coma
// (útil para agregar el dominio de Vercel una vez desplegado el frontend).
// Si no se define, se permiten los orígenes típicos de desarrollo local.
const origenesPermitidos = (process.env.FRONTEND_URL || 'http://localhost:3000')
  .split(',')
  .map((origen) => origen.trim())
  .filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    // Permite peticiones sin origin (Postman, curl, server-to-server)
    if (!origin || origenesPermitidos.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Origen no permitido por CORS: ${origin}`));
    }
  }
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());

// Rutas
app.use('/api/auth', authRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ message: 'API E-commerce funcionando' });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

module.exports = app;
