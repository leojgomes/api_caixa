const express = require('express');
const router = express.Router();
const{getTransacao, createOneTransacao, getSaldo} = require('../controller/transacoesController');


router.get('/', getTransacao);
router.post('/', createOneTransacao);
router.get('/saldo', getSaldo)

module.exports = router