import { useState } from 'react';
import { registrarPedido } from '../services/pedidoService';
import './pedidoForm.css';

function PedidoForm({ actualizarPedidos }) {

    const [codigo, setCodigo] = useState('');
    const [cliente, setCliente] = useState('');
    const [categoria, setCategoria] = useState('');
    const [cantidad, setCantidad] = useState('');
    const [precio, setPrecio] = useState('');

    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        setMensaje('');
        setError(false);

        const pedido = {
            codigo,
            cliente,
            categoria,
            cantidad: Number(cantidad),
            precio_unitario: Number(precio)
        };

        try {
            await registrarPedido(pedido);

            setMensaje('Pedido registrado correctamente');

            setCodigo('');
            setCliente('');
            setCategoria('');
            setCantidad('');
            setPrecio('');

            await actualizarPedidos();

        } catch (error) {
            setError(true);
            setMensaje(error.message);
        }
    }

    return (
        <section className="formulario">
            <h2>Registrar pedido</h2>

            <form onSubmit={handleSubmit}>

                <label>Código</label>
                <input
                    type="text"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    placeholder="PED-123"
                    required
                />

                <label>Cliente</label>
                <input
                    type="text"
                    value={cliente}
                    onChange={(e) => setCliente(e.target.value)}
                    required
                />

                <label>Categoría</label>
                <input
                    type="text"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                />

                <label>Cantidad</label>
                <input
                    type="number"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    min="1"
                    required
                />

                <label>Precio unitario</label>
                <input
                    type="number"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    min="0"
                    step="any"
                    required
                />

                <button type="submit">Registrar pedido</button>

                {mensaje && (
                    <p className={error ? 'mensaje-error' : 'mensaje-exito'}>
                        {mensaje}
                    </p>
                )}

            </form>
        </section>
    );
}

export default PedidoForm;