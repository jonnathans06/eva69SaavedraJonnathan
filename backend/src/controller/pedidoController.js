const pedidoService = require('../services/pedidoServices');

class PedidoController {

    listarPedidos(req, res) {
        try {
            const pedidos = pedidoService.listarPedidos();

            res.status(200).json(pedidos);

        } catch (error) {
            res.status(500).json({
                mensaje: 'Error al consultar los pedidos'
            });
        }
    }

    registrarPedido(req, res) {
        try {
            const pedido = pedidoService.registrarPedido(req.body);

            res.status(201).json(pedido);

        } catch (error) {
            res.status(400).json({
                mensaje: error.message
            });
        }
    }
}

module.exports = new PedidoController();