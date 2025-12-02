const agregarGift = (e) => {

e.preventDefault();

const id = datos.at(-1).id + 1;

const gift = document.querySelector("#gift").value;
const tipo = document.querySelector("#tipo").value;
const tiempo = document.querySelector("#tiempo").value;
const precio = document.querySelector("#precio").value;
const imagen = document.querySelector("#imagen").value;

datos.push(new Gift(id, gift, tipo, tiempo, precio, imagen));

formAgregar.reset();

cargarTabla();
};