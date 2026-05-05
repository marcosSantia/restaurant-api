const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.url} - ${err.message}`);

  // si el error tiene status definido (nuestros services)
  if (err.status) {
    return res.status(err.status).json({
      error: err.message
    });
  }

  // errores de mongoose
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Datos inválidos',
      details: err.message
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      error: 'ID inválido'
    });
  }

  // fallback
  res.status(500).json({
    error: 'Error interno del servidor'
  });
};

module.exports = errorHandler;
