
const calcularEstadisticas = () => {

const estadisticas = datos.reduce((acc, item) => {
acc[item.tipo] = (acc[item.tipo] || 0) + 1;
return acc;
}, {});

return estadisticas;
};


const precioPromedio = datos.reduce((sum, item) => {
return sum + parseFloat(item.precio);
}, 0) / datos.length;+

const giftMasCaro = datos.reduce((max, item) => {
return item.precio > max.precio ? item : max;
});