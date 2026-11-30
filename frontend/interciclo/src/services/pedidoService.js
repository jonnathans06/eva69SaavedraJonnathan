const API_URL = 'http://localhost:3000/pedidos';

export async function listarPedidos() {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
        throw new Error('Error al consultar los pedidos');
    }

    return await respuesta.json();
}

export async function registrarPedido(pedido) {
    const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(pedido)
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(datos.mensaje || 'Error al registrar el pedido');
    }

    return datos;
}