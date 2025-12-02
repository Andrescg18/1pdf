window.BorrarGift = (id) => {

const index = datos.findIndex((item) => item.id === id);

const validar = confirm(
`¿Está seguro que quiere eliminar la gift Card ${datos[index].gift}?`
);

if (validar) {

datos.splice(index, 1);
cargarTabla();
}
};