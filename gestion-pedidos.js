const ESTADOS_VALIDOS = ["Pendiente", "En preparación", "Enviado", "Entregado", "Cancelado"];

const pedidos = [
    { id: 1, cliente: "Juan Pérez", producto: "Teclado", estado: "Pendiente" },
    { id: 2, cliente: "María López", producto: "Mouse", estado: "En preparación" }
];

function mostrarPedidos() {
    return [...pedidos];
}

function buscarPedido(id) {
    return pedidos.find(pedido => pedido.id === id);
}

function actualizarEstado(id, nuevoEstado) {
    if (!ESTADOS_VALIDOS.includes(nuevoEstado)) {
        throw new Error("Estado no válido: " + nuevoEstado);
    }
    const pedido = buscarPedido(id);
    if (!pedido) {
        throw new Error("Pedido no encontrado");
    }
    pedido.estado = nuevoEstado;
    return pedido;
}

if (typeof module !== "undefined") {
    module.exports = { mostrarPedidos, buscarPedido, actualizarEstado };
}