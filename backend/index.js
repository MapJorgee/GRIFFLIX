const express = require("express");
const app = express();
const puerto = 3000;

app.listen(puerto, () => {
    console.log("Servidor activo");
});

app.get("/", (req, res) => {
    res.send("Bienvenido a GRIFFLIX")
});


