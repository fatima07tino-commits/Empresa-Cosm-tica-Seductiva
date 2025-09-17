// Selección de elementos
const botonesAgregar = document.querySelectorAll(".agregar");
const carritoDiv = document.getElementById("carrito");
const itemsCarrito = document.getElementById("items-carrito");
const totalSpan = document.getElementById("total");
const cerrarCarrito = document.getElementById("cerrar-carrito");
const abrirCarrito = document.getElementById("abrir-carrito");
const contador = document.getElementById("contador");

// Cargar carrito desde LocalStorage o inicializar vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Función para actualizar carrito
function actualizarCarrito(){
  itemsCarrito.innerHTML = "";
  let total = 0;
  let cantidadTotal = 0;

  carrito.forEach((item, index) => {
    total += item.precio * item.cantidad;
    cantidadTotal += item.cantidad;

    const div = document.createElement("div");
    div.innerHTML = `
      <p>
        ${item.nombre} - $${item.precio.toFixed(2)}
        <div style="display:inline-block; margin-left:10px;">
          <button onclick="modificarCantidad(${index}, -1)">-</button>
          <span style="margin:0 5px;">${item.cantidad}</span>
          <button onclick="modificarCantidad(${index}, 1)">+</button>
        </div>
        <button onclick="eliminarProducto(${index})" style="margin-left:10px;">X</button>
      </p>
    `;
    itemsCarrito.appendChild(div);
  });

  totalSpan.textContent = total.toFixed(2);
  contador.textContent = cantidadTotal;

  if(carrito.length === 0){
    itemsCarrito.innerHTML = "<p>Tu carrito está vacío</p>";
  }

  // Guardar carrito en LocalStorage
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Función para modificar cantidad
function modificarCantidad(index, cantidad){
  carrito[index].cantidad += cantidad;
  if(carrito[index].cantidad < 1){
    carrito.splice(index, 1);
  }
  actualizarCarrito();
}

// Agregar productos al carrito
botonesAgregar.forEach(btn => {
  btn.addEventListener("click", () => {
    const producto = btn.parentElement;
    const nombre = producto.querySelector(".nombre").textContent;
    const precio = parseFloat(producto.querySelector(".precio").textContent.replace('$',''));

    const itemExistente = carrito.find(item => item.nombre === nombre);
    if(itemExistente){
      itemExistente.cantidad += 1;
    } else {
      carrito.push({ nombre, precio, cantidad: 1 });
    }

    actualizarCarrito();
  });
});

// Eliminar producto del carrito
function eliminarProducto(index){
  carrito.splice(index, 1);
  actualizarCarrito();
}

// Abrir carrito
abrirCarrito.addEventListener("click", () => {
  carritoDiv.style.display = "block";
});

// Cerrar carrito
cerrarCarrito.addEventListener("click", () => {
  carritoDiv.style.display = "none";
});

// Inicializar carrito al cargar la página
actualizarCarrito();
