import { useEffect, useState } from "react";
import PedidoForm from "./components/PedidoForm";
import { listarPedidos } from "./services/pedidoService";
import "./App.css";

function App() {
  const [pedidos, setPedidos] = useState([]);
  const [error, setError] = useState("");

  async function actualizarPedidos() {
    try {
      const datos = await listarPedidos();
      setPedidos(datos);
      setError("");
    } catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    async function cargarPedidos() {
      try {
        const datos = await listarPedidos();
        setPedidos(datos);
        setError("");
      } catch (error) {
        setError(error.message);
      }
    }

    cargarPedidos();
  }, []);

  return (
    <div className="contenedor">
      <header>
        <h1>Gestión de pedidos</h1>
        <p>Distribuidora</p>
      </header>

      <PedidoForm actualizarPedidos={actualizarPedidos} />

      <section className="listado">
        <h2>Pedidos registrados</h2>

        {error && <p className="mensaje-error">{error}</p>}

        {pedidos.length === 0 && !error ? (
          <p>No hay pedidos registrados.</p>
        ) : (
          <div className="tabla-contenedor">
            <table>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Cliente</th>
                  <th>Categoría</th>
                  <th>Cantidad</th>
                  <th>Precio</th>
                  <th>Total</th>
                  <th>Despacho</th>
                </tr>
              </thead>

              <tbody>
                {pedidos.map((pedido) => (
                  <tr
                    key={pedido.codigo}
                    className={pedido.total > 500 ? "pedido-alerta" : ""}
                  >
                    <td>{pedido.codigo}</td>
                    <td>{pedido.cliente}</td>
                    <td>{pedido.categoria}</td>
                    <td>{pedido.cantidad}</td>
                    <td>${Number(pedido.precio_unitario).toFixed(2)}</td>
                    <td>${Number(pedido.total).toFixed(2)}</td>
                    <td>{pedido.codigo_despacho}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pedidos.some((pedido) => pedido.total > 500) && (
          <div className="advertencia">
            <p>Advertencia: existen pedidos con un total superior a USD 500.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
