const agregarGift = (e) => {
e.preventDefault();
const precio = document.querySelector("#precio").value;
if (precio <= 0) {
alert('El precio debe ser mayor a 0');
return;
}

};