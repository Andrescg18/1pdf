const producto = document.getElementById("producto");
const tipo = document.getElementById("tipo");
const tiempo = document.getElementById("tiempo");
const precio = document.getElementById("precio");
const tablaBody = document.getElementById("tablaBody");
const agregarBtn = document.getElementById("agregarBtn");


let productos = JSON.parse(localStorage.getItem("productos")) || [];


cargarProductosGuardados();

agregarBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const prod = producto.value.trim();
    const ti = tipo.value.trim();
    const tiem = tiempo.value.trim();
    const pre = precio.value.trim();

    if (!prod || !ti || !tiem || !pre) {
        alert("Completa todos los campos");
        return;
    }

    const nuevoProducto = {
        producto: prod,
        tipo: ti,
        tiempo: tiem,
        precio: pre
    };

   
    productos.push(nuevoProducto);

    localStorage.setItem("productos", JSON.stringify(productos));

   
    agregarFila(nuevoProducto);

 
    producto.value = "";
    tipo.value = "";
    tiempo.value = "";
    precio.value = "";
});

function agregarFila(item) {
    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${item.producto}</td>
        <td>${item.tipo}</td>
        <td>${item.tiempo}</td>
        <td>$${item.precio}</td>
    `;

    tablaBody.appendChild(fila);
}


function cargarProductosGuardados() {
    productos.forEach(item => agregarFila(item));
}
