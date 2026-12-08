const db = require('../database/database');
function obtenerAnimes() {
    const animes = db.prepare('SELECT * FROM anime').all();
    return animes;
}
module.exports = { obtenerAnimes };

