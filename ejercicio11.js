window.MostrarModal = (id) => {
idGiftUpdate = id;
const index = datos.findIndex((item) => item.id === id);

document.querySelector("#gift-modal").value = datos[index].gift;
document.querySelector("#tipo-modal").value = datos[index].tipo;
document.querySelector("#tiempo-modal").value = datos[index].tiempo;
document.querySelector("#precio-modal").value = datos[index].precio;
document.querySelector("#imagen-modal").value = datos[index].imagen;

myModal.show();
};