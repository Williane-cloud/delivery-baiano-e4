const { Router } = require('express');
const authController = require('../controllers/authController');
const autenticar = require('../middlewares/autenticar');

const router = Router();

router.post('/auth/cadastro', authController.cadastrar);
router.post('/auth/login', authController.entrar);
router.get('/auth/eu', autenticar, authController.eu);

module.exports = router;