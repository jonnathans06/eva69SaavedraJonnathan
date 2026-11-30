const db = require('../database/conexion');

class PedidoRepository {

    listar() {
        return db.prepare(`
            SELECT * FROM pedidos
            ORDER BY rowid DESC
        `).all();
    }

    buscarPorCodigo(codigo) {
        return db.prepare(`
            SELECT * FROM pedidos
            WHERE codigo = ?
        `).get(codigo);
    }

    guardar(pedido) {
        const consulta = db.prepare(`
            INSERT INTO pedidos (
                codigo,
                cliente,
                categoria,
                cantidad,
                precio_unitario,
                total,
                codigo_despacho
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        `);

        consulta.run(
            pedido.codigo,
            pedido.cliente,
            pedido.categoria,
            pedido.cantidad,
            pedido.precio_unitario,
            pedido.total,
            pedido.codigo_despacho
        );

        return this.buscarPorCodigo(pedido.codigo);
    }
}

module.exports = new PedidoRepository();