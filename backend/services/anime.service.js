const db = require('../database/database');

function obtenerAnimes() {
    const animes = db.prepare('SELECT * FROM anime').all();
    return animes;
}

function obtenerAnimePorId(id){
    const animes = db.prepare('SELECT * FROM anime WHERE id = ?').get(id);
    return animes;
}
function crearAnime(anime){
    const resultado = db.prepare('INSERT INTO anime (titulo, sinopsis, genero, episodios, puntuacion, fecha_estreno, finalizado) VALUES (?,?,?,?,?,?,?)')
        .run(anime.titulo, anime.sinopsis, anime.genero, anime.episodios, anime.puntuacion, anime.fecha_estreno, anime.finalizado);
    return resultado;
}

function modificarAnime(id, anime){
    const modificacion = db.prepare('UPDATE anime SET titulo = ?, sinopsis = ?, genero = ?, episodios = ?, puntuacion = ?, fecha_estreno = ?, finalizado = ? WHERE id = ?')
        .run(anime.titulo, anime.sinopsis, anime.genero, anime.episodios, anime.puntuacion, anime.fecha_estreno, anime.finalizado, id);
    return modificacion;
}

function eliminarAnime(id){
    const resultado = db.prepare('DELETE FROM anime WHERE id = ?')
        .run(id)
    return resultado;
}
module.exports = { obtenerAnimes, obtenerAnimePorId, crearAnime, modificarAnime, eliminarAnime };

