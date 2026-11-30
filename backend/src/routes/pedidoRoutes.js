const express = require('express');
const pedidoController = require('../controller/pedidoController');

const router = express.Router();

router.get('/', (req, res) => {
    pedidoController.listarPedidos(req, res);
});

router.post('/', (req, res) => {
    pedidoController.registrarPedido(req, res);
});

module.exports = router;