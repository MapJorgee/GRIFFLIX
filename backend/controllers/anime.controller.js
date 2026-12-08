const animeService = require("../services/anime.service.js");
function listarAnimes (req, res) {
    const animes = animeService.obtenerAnimes();
    res.json(animes);
}
module.exports = { listarAnimes };
