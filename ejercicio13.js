
fetch('http://miservidor.com/api/gifts')
.then(response => response.json())
.then(datos => {

renderizarTabla(datos);
})
.catch(error => {
console.error('Error:', error);
});

fetch('http://miservidor.com/api/gifts', {
method: 'POST',
headers: {
'Content-Type': 'application/json'
},
body: JSON.stringify(nuevoGift)
})
.then(response => response.json())
.then(data => {
console.log('Gift creado:', data);
cargarTabla();
});