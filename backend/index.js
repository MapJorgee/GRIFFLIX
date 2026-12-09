const express = require("express");
const animeRoutes = require("./routes/anime.routes.js");
const app = express();
const puerto = 3000;

app.get("/", (req, res) => {
    res.send("Bienvenido a GRIFFLIX")
});

app.use(express.json());

app.use('/animes', animeRoutes);

app.listen(puerto, () => {
    console.log("Servidor activo");
});




