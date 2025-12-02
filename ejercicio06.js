cuerpoTabla.innerHTML = "";

datos.map((item) => {

const fila = document.createElement("tr");

const celdas = `
<td>${item.gift}</td>
<td>${item.tipo}</td>
<td>${item.tiempo}</td>
<td>$${item.precio}</td>
<td>
<div class="d-flex gap-2">
<button class="btn btn-outline-warning"
onclick="window.MostrarModal(${item.id})">
<i class="fas fa-pencil-alt"></i>
</button>
<button class="btn btn-outline-danger"
onclick="window.BorrarGift(${item.id})">
<i class="fas fa-times"></i>
</button>
</div>
</td>
`;

fila.innerHTML = celdas;
cuerpoTabla.appendChild(fila);
});
};
// Ejecutar al cargar la página
cargarTabla();