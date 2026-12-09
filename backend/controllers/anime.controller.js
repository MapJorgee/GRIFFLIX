const animeService = require("../services/anime.service.js");
const animeValidator = require("../validators/anime.validator.js");
function listarAnimes (req, res) {
    const animes = animeService.obtenerAnimes();
    res.json(animes);
}

function buscarAnime (req, res) {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({error: 'ID no valido'});
    }
    const anime = animeService.obtenerAnimePorId(id);
    if (!anime) {

        return res.status(404).json({error: 'No se encontro anime con el id ' + id});
    }
    res.json(anime);
}

function crearAnime (req, res) {
    const anime = req.body;
    const error = animeValidator.validarAnime(anime);
    if (error !== null) {
        return res.status(400).json({error:error});
    } else {
        const resultado = animeService.crearAnime(anime);
        return res.status(201).json({"Mensaje": 'Exito', "id": resultado.lastInsertRowid});
    }

}

function modificarAnime(req, res) {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({error: 'ID no valido'});
    }
    const anime = req.body;
    const error = animeValidator.validarAnime(anime);
    if (error !== null) {
        return res.status(400).json({error: error});
    }
    const modificacion = animeService.modificarAnime(id, anime);
    if (modificacion.changes === 0) {
        return res.status(404).json({error: 'No se ha modificado nada'});
    }
    return res.status(200).json('Exito');
}

function eliminarAnime (req, res) {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({error: 'ID no valido'});
    }
    const resultado = animeService.eliminarAnime(id);
    if (resultado.changes === 0) {
        return res.status(404).json({error: 'No se ha eliminado nada'});
    } else {
        return res.status(200).json('Exito');
    }
}

module.exports = { listarAnimes, buscarAnime, crearAnime, modificarAnime, eliminarAnime};
