function validarAnime(anime) {

    if (!anime || typeof anime !== 'object' || Array.isArray(anime)) {
        return 'Error, no hay datos validos';
    }

    if (typeof anime.titulo !== 'string' || anime.titulo.trim() === '') {
        return 'El titulo no es valido';
    }

    if (typeof anime.sinopsis !== 'string' || anime.sinopsis.trim() === '') {
        return 'La sinopsis no es valida';
    }

    if (typeof anime.genero !== 'string' || anime.genero.trim() === '') {
        return 'El genero no es valido';
    }

    if (!Number.isInteger(anime.episodios) || anime.episodios <= 0) {
        return 'El numero de episodios no es valido';
    }

    if (!Number.isFinite(anime.puntuacion) || anime.puntuacion < 0 || anime.puntuacion > 10) {
        return 'La puntuacion no es valida';
    }

    if (typeof anime.fecha_estreno !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(anime.fecha_estreno)) {
        return 'El formato de la fecha no es valido';
    }

    const fecha = new Date(anime.fecha_estreno);

    if (Number.isNaN(fecha.getTime()) ||
        fecha.toISOString().slice(0, 10) !== anime.fecha_estreno) {
        return 'La fecha no es valida';
    }

    if (anime.recomendada !== 0 && anime.recomendada !== 1) {
        return 'Recomendada debe ser 0 o 1';
    }

    if (anime.finalizado !== 0 && anime.finalizado !== 1) {
        return 'Finalizado debe ser 0 o 1';
    }

    return null;
}

module.exports = { validarAnime };
