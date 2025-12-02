const giftUpdate = (e) => {

e.preventDefault();

const index = datos.findIndex((item) => item.id === idGiftUpdate);

datos[index].gift = document.querySelector("#gift-modal").value;
datos[index].tipo = document.querySelector("#tipo-modal").value;
datos[index].tiempo = document.querySelector("#tiempo-modal").value;
datos[index].precio = document.querySelector("#precio-modal").value;
datos[index].imagen = document.querySelector("#imagen-modal").value;

cargarTabla();

myModal.hide();
};