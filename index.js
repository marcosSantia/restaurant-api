require('dotenv').config();

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const morgan = require('morgan');

const rateLimit = require('express-rate-limit');

const express = require('express');
const mongoose = require('mongoose');
const ordersRoutes = require('./routes/orders');
const errorHandler = require('./middlewares/errorHandler');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: 'Demasiadas requests, intentá más tarde'
});

app.use(limiter);

const app = express();
app.use(morgan('dev'));
/* logging (lo que agregamos recién) */
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});


/* Conexión a MongoDB */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Conectado a MongoDB 🚀'))
  .catch(err => console.log('Error de conexión:', err));

/* middleware para parsear JSON */
app.use(express.json());


/* RUTAS */
app.use('/orders', ordersRoutes);
app.use(errorHandler); // Usar el middleware de manejo de errores

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});