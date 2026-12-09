const db = require('../database/database');
function obtenerAnimes() {
    const animes = db.prepare('SELECT * FROM anime').all();
    return animes;
}
function obtenerAnimePorId(id){
    const animes = db.prepare('SELECT * FROM anime WHERE id = ?').get(id);
    return animes;
}
module.exports = { obtenerAnimes, obtenerAnimePorId };

