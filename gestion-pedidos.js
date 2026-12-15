// Lista de pedidos de la tienda
const pedidos = [
    {
        id: 1,
        cliente: "Juan Pérez",
        producto: "Teclado",
        estado: "Pendiente"
    },
    {
        id: 2,
        cliente: "María López",
        producto: "Mouse",
        estado: "En preparación"
    }
];

// Mostrar todos los pedidos
function mostrarPedidos() {
    return pedidos;
}

// Buscar un pedido por su identificador
function buscarPedido(id) {
    return pedidos.find(pedido => pedido.id === id);
}

// Actualizar el estado de un pedido
function actualizarEstado(id, nuevoEstado) {
    const pedido = buscarPedido(id);

    if (pedido) {
        pedido.estado = nuevoEstado;
        return "Estado actualizado correctamente";
    }

    return "Pedido no encontrado";
}
