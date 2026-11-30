const pedidoRepository = require("../repositories/pedidoRepositories");

class PedidoService {
  listarPedidos() {
    return pedidoRepository.listar();
  }

  registrarPedido(datos) {
    if (!datos || typeof datos !== "object") {
      throw new Error("Datos del pedido inválidos");
    }

    let { codigo, cliente, categoria, cantidad, precio_unitario } = datos;

    if (
      typeof codigo !== "string" ||
      typeof cliente !== "string" ||
      typeof categoria !== "string"
    ) {
      throw new Error("Los campos de texto son obligatorios");
    }

    codigo = codigo.trim();
    cliente = cliente.trim();
    categoria = categoria.trim();

    if (!codigo || !cliente || !categoria) {
      throw new Error("Todos los campos son obligatorios");
    }

    if (codigo.length < 4 || codigo.charAt(3) !== "-") {
      throw new Error("El código debe contener un guion en la cuarta posición");
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      throw new Error("La cantidad debe ser un entero mayor que cero");
    }

    if (
      typeof precio_unitario !== "number" ||
      !Number.isFinite(precio_unitario) ||
      precio_unitario < 0
    ) {
      throw new Error("El precio debe ser un número no negativo");
    }

    const existente = pedidoRepository.buscarPorCodigo(codigo);

    if (existente) {
      throw new Error("Ya existe un pedido con ese código");
    }

    let total = cantidad * precio_unitario;

    if (cantidad > 10) {
      total -= total * 0.1;
    }

    const vocales = ["a", "e", "i", "o", "u"];
    const primeraLetra = categoria.charAt(0).toLowerCase();

    if (vocales.includes(primeraLetra)) {
      total -= 15;
    }

    total = Math.max(0, total);
    total = Math.round((total + Number.EPSILON) * 100) / 100;

    const codigo_despacho =
      codigo.substring(0, 3) + cliente.length + String(cantidad).slice(-1);

    const pedido = {
      codigo,
      cliente,
      categoria,
      cantidad,
      precio_unitario,
      total,
      codigo_despacho,
    };

    return pedidoRepository.guardar(pedido);
  }
}

module.exports = new PedidoService();
