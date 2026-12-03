const { Router } = require('express');
const { login } = require('../controllers/auth.controller');
const { loginLimiter } = require('../middlewares/rateLimiter.middleware');
// cambio recomendado : importar el middleware de validación
const { validateAge } = require('../middlewares/auth.middleware');

const router = Router();

// cambio recomendado : si la consigna pide validar el campo en esta ruta,
// colócalo antes del controlador (ejemplo: router.post('/login', loginLimiter, validateAge, login);)
router.post('/login', loginLimiter, login);

module.exports = router;
