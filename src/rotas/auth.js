const { Router } = require('express');
const authController = require('../controllers/authController');
const autenticar = require('../middlewares/autenticar');
const { validarCadastro, validarLogin } = require('../middlewares/validar');

const router = Router();

router.post('/auth/cadastro', validarCadastro, authController.cadastrar);
router.post('/auth/login', validarLogin, authController.entrar);
router.get('/auth/eu', autenticar, authController.eu);

module.exports = router;