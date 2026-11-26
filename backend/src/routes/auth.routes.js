const { Router } = require('express');
const { login } = require('../controllers/auth.controller');
const {loginLimiter}= require('../middlewares/rateLimiter.middleware');


const router = Router();



router.post('/login',loginLimiter,login);

module.exports = router;
