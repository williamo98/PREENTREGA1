// ===============================
// 1. Variables, constantes y arrays
// ===============================
const productos = [
  { id: 1, nombre: "Camiseta", precio: 20000 },
  { id: 2, nombre: "Pantalón", precio: 35000 },
  { id: 3, nombre: "Zapatillas", precio: 80000 },
  { id: 4, nombre: "Gorra", precio: 15000 }
];

let carrito = [];

// ===============================
// 2. Funciones
// ===============================

// Mostrar productos disponibles
function mostrarProductos() {
  let lista = "Productos disponibles:\n";
  for (let producto of productos) {
    lista += `${producto.id} - ${producto.nombre} ($${producto.precio})\n`;
  }
  alert(lista);
}

// Agregar producto al carrito
const agregarAlCarrito = () => {
  let id = parseInt(prompt("Ingresa el ID del producto que deseas comprar:"));
  let producto = productos.find(p => p.id === id);

  if (producto) {
    carrito.push(producto);
    alert(`${producto.nombre} fue agregado al carrito ✅`);
  } else {
    alert("Producto no encontrado ❌");
  }
}

// Calcular el total
function calcularTotal() {
  let total = 0;
  for (let item of carrito) {
    total += item.precio;
  }
  return total;
}

// ===============================
// 3. Simulación con ciclos y condicionales
// ===============================
alert("Bienvenido a la tienda 🛍️");

let continuar = true;

while (continuar) {
  mostrarProductos();
  agregarAlCarrito();
  continuar = confirm("¿Deseas agregar otro producto?");
}

// ===============================
// 4. Mostrar resultado
// ===============================
alert("Gracias por tu compra 🎉");
console.log("Tu carrito de compras:", carrito);
console.log("Total a pagar: $" + calcularTotal());