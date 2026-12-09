const express = require("express");
const app = express();
const puerto = 3000;

app.get("/", (req, res) => {
    res.send("Bienvenido a GRIFFLIX")
});

app.listen(puerto, () => {
    console.log("Servidor activo");
});


