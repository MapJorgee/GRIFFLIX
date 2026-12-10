CREATE TABLE IF NOT EXISTS anime (
    id INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL,
    sinopsis TEXT NOT NULL,
    genero TEXT NOT NULL,
    episodios INTEGER NOT NULL CHECK (episodios > 0),
    puntuacion REAL NOT NULL CHECK (puntuacion BETWEEN 0 AND 10),
    fecha_estreno TEXT NOT NULL,
    recomendada INTEGER NOT NULL DEFAULT 0 CHECK (recomendada IN (0,1)),
    finalizado INTEGER NOT NULL DEFAULT 0 CHECK (finalizado IN (0, 1))
);
