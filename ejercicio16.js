localStorage.setItem(
'misGifts',
JSON.stringify(datos)
);

const datosGuardados =
localStorage.getItem('misGifts');
if (datosGuardados) {
datos = JSON.parse(datosGuardados);
} else {

}