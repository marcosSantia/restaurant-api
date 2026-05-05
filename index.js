require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const ordersRoutes = require('./routes/orders');
const errorHandler = require('./middlewares/errorHandler');

// 🔥 1. crear app PRIMERO
const app = express();

// 🔥 2. rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Demasiadas requests, intentá más tarde'
});
app.use(limiter);

// 🔥 3. middlewares
app.use(morgan('dev'));
app.use(express.json());

// 🔥 4. rutas
app.use('/orders', ordersRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 🔥 5. error handler (SIEMPRE último)
app.use(errorHandler);

// 🔥 6. DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Conectado a MongoDB 🚀'))
  .catch(err => console.log('Error de conexión:', err));

// 🔥 7. server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});