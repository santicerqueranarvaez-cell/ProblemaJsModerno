// Inventario de Productos

const productos = [
    { id: 1, nombre: "Cafe", categoria: "bebidas", precio: 12000, stock: 8 },
    { id: 2, nombre: "Arroz", categoria: "granos", precio: 4500, stock: 3 },
    { id: 3, nombre: "Jabon", categoria: "aseo", precio: 3500, stock: 25 },
    { id: 4, nombre: "Leche", categoria: "bebidas", precio: 4000, stock: 2 },
    { id: 5, nombre: "Lentejas", categoria: "granos", precio: 5000, stock: 15 },
    { id: 6, nombre: "Shampoo", categoria: "aseo", precio: 9500, stock: 1 },
    { id: 7, nombre: "Te", categoria: "bebidas", precio: 8000, stock: 12 },
];

// Pedidos del mes

const pedidos = [
    {
        id: 101,
        cliente: "Ana",
        items: [
            { productoId: 1, cantidad: 2 },
            { productoId: 3, cantidad: 1 }
        ]
    },
    {
        id: 102,
        cliente: "Luis",
        items: [
            { productoId: 2, cantidad: 5 }
        ]
    },
    {
        id: 103,
        cliente: "Ana",
        items: [
            { productoId: 4, cantidad: 3 },
            { productoId: 7, cantidad: 2 }
        ]
    },
    {
        id: 104,
        cliente: "Marta",
        items: [
            { productoId: 1, cantidad: 1 }
        ]
    },
    {
        id: 105,
        cliente: "Luis",
        items: [
            { productoId: 5, cantidad: 4 },
            { productoId: 6, cantidad: 1 }
        ]
    }
];

const inventario = productos.map(({ nombre, precio}) => ({   
    nombre,
    precio
}));
 
const stocks = productos
    .filter(({ stock }) => stock <= 5)
    .map(({ nombre, stock }) => ({
        nombre,
        stock
    }));

const valor_total = productos.reduce((acumulador, {precio, stock}) => { return acumulador + (precio * stock);
}, 0);



const pago_pedidos = pedidos.map(({ id, cliente, items }) => {

    const total = items.reduce((acumulador, { productoId, cantidad }) => {

        const producto = productos.find(producto => producto.id === productoId);

        return acumulador + producto.precio * cantidad;

    }, 0);

    return {
        id,
        cliente,
        total
    };
});

// Misión 5

const facturacionTotal = pago_pedidos.reduce(
    (acumulador, { total }) => acumulador + total,
    0
);

const numeroPedidos = pago_pedidos.length;

const gastoPorCliente = pago_pedidos.reduce(
    (acumulador, { cliente, total }) => {
        acumulador[cliente] = (acumulador[cliente] || 0) + total;
        return acumulador;
    },
    {}
);

const resumen = {
    facturacionTotal,
    numeroPedidos,
    gastoPorCliente
};

async function obtenerUsuarios() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
    const usuarios = await respuesta.json();

    const lista = usuarios.map(usuario => ({
      nombre: usuario.name,
      correo: usuario.email
    }));

    console.log(lista);
    return lista;

  } catch (error) {
    console.error("Error al obtener los usuarios:", error);
  }
}

obtenerUsuarios();

console.log(resumen);
console.log(pago_pedidos);
console.log(valor_total)
console.log(inventario);
console.log(stocks);
