const jwt = require('jsonwebtoken');

function auth(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({
      mensaje: 'Debes iniciar sesión'
    });
  }

  const token = authorization.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: decoded.sub,
      role: decoded.role
    };

    next();
  } catch (error) {
    return res.status(401).json({
      mensaje: 'Token inválido o expirado'
    });
  }
}

function requireRole(role) {
  const roles = Array.isArray(role) ? role : [role];
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        mensaje: 'No tienes permisos para realizar esta acción'
      });
    }
    next();
  };
}

// cambio recomendado: middleware independiente para validar campos de entrada
function validateAge(req, res, next) {
  const { edad } = req.body;

  // Si exige que el campo venga y cumpla una regla (ejemplo: número mayor a 25)
  if (edad === undefined || edad === null || edad === '') {
    return res.status(400).json({
      mensaje: 'La edad es obligatoria'
    });
  }

  const ageNumber = Number(edad);
  if (!Number.isInteger(ageNumber) || ageNumber <= 25) {
    return res.status(400).json({
      mensaje: 'La edad debe ser un número entero mayor a 25'
    });
  }

  req.body.edad = ageNumber;
  next();
}

// cambio recomendado : exportar validateAge junto con auth y requireRole
module.exports = { auth, requireRole, validateAge };