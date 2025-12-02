const producto = document.getElementById("producto");
const tipo = document.getElementById("tipo");
const tiempo = document.getElementById("tiempo");
const precio = document.getElementById("precio");
const tablaBody = document.getElementById("tablaBody");
const agregarBtn = document.getElementById("agregarBtn");


async function cargarProductos() {
    const res = await fetch("/api/productos");
    const data = await res.json();

    data.forEach(item => agregarFila(item));
}


agregarBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    const nuevo = {
        producto: producto.value,
        tipo: tipo.value,
        tiempo: tiempo.value,
        precio: precio.value
    };

    await fetch("/api/productos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevo)
    });

    agregarFila(nuevo);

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


cargarProductos();
