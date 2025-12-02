import express from "express";
import fs from "fs";

const app = express();
const PORT = 3000;


app.use(express.json());


app.use(express.static("public"));


app.get("/api/productos", (req, res) => {
    const data = fs.readFileSync("./data/productos.json", "utf8");
    res.json(JSON.parse(data));
});

app.post("/api/productos", (req, res) => {
    const nuevo = req.body;

    const data = JSON.parse(fs.readFileSync("./data/productos.json", "utf8"));
    data.push(nuevo);

    fs.writeFileSync("./data/productos.json", JSON.stringify(data, null, 2));

    res.json({ mensaje: "Producto agregado", nuevo });
});


app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
