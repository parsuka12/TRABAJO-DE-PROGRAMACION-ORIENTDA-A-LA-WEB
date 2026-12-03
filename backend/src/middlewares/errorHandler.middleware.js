const errorHandler = (err, req, res, next) => {
  console.error('Error global:', err.stack);

  // cambio recomendado para el parcial: si piden mapear un error concreto (ej. ZodError o un código específico)
  // aquí puedes devolver su estado HTTP (como 400 o 409) antes de caer en el 500 genérico
  if (err.name === 'ZodError') {
    return res.status(400).json({
      mensaje: 'Datos inválidos',
      // cambio recomendado para el parcial: ajusta el detalle según lo que pida la consigna
      detalles: err.issues || err.errors || []
    });
  }

  res.status(500).json({
    mensaje: 'Ocurrió un error interno en el servidor',
    // cambio recomendado para el parcial: si piden incluir algún dato adicional o ajustar el mensaje en desarrollo
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
};

module.exports = { errorHandler };