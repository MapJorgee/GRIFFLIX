# GRIFFLIX

GRIFFLIX es un proyecto web dedicado a la gestión de un catálogo de animes. El proyecto dispone de un frontend desarrollado con HTML y CSS y un backend que permite consultar, crear, modificar y eliminar animes mediante una API REST.

## Integrantes

- Jorge López (MapJorgee)
- Diego Peligero (Peligero67)

## Tecnologías utilizadas

- HTML5 y CSS3
- JavaScript
- Node.js y Express
- SQLite (better-sqlite3)
- ESLint
- Postman
- Git y GitHub

## Instalación del proyecto

Para ejecutar el proyecto es necesario tener instalados Git, Node.js y npm.

Clonar el repositorio:

```bash
git clone https://github.com/MapJorgee/GRIFFLIX.git
```

Acceder a la carpeta del proyecto:

```bash
cd GRIFFLIX
```

## Ejecución del backend

Acceder a la carpeta backend:

```bash
cd backend
```

Instalar las dependencias:

```bash
npm ci
```

Iniciar el servidor:

```bash
node index.js
```

El servidor estará disponible en http://localhost:3000.

La base de datos se crea automáticamente al iniciar el servidor.

## Ejecución del frontend

Abrir el archivo `Frontend/HTML/index.html` en cualquier navegador.

No es necesario instalar dependencias para ejecutar el frontend. En esta versión, el frontend y el backend funcionan de forma independiente.

## Estructura del backend

El backend está dividido en diferentes carpetas para organizar el código y separar sus responsabilidades.

- `controllers`: gestionan las peticiones y respuestas HTTP.
- `services`: realizan las operaciones sobre la base de datos.
- `routes`: definen las rutas de la API.
- `database`: contiene la conexión y la estructura de la base de datos SQLite.
- `validators`: comprueban que los datos recibidos sean correctos.
- `index.js`: configura e inicia el servidor Express.

## Endpoints de la API

- GET /animes: obtener todos los animes.
- GET /animes/:id: obtener un anime mediante su ID.
- POST /animes: crear un nuevo anime.
- PUT /animes/:id: modificar un anime existente.
- DELETE /animes/:id: eliminar un anime.

## Base de datos

La base de datos utiliza SQLite y contiene una tabla llamada anime con los siguientes atributos:

- id
- titulo
- sinopsis
- genero
- episodios
- puntuacion
- fecha_estreno
- finalizado

Se han implementado validaciones para comprobar los tipos de datos, los identificadores, las fechas, el número de episodios y las puntuaciones.

## Códigos HTTP

- 200: operación realizada correctamente.
- 201: anime creado correctamente.
- 400: datos o identificador incorrectos.
- 404: anime no encontrado.

## Pruebas con Postman

El repositorio incluye el archivo `GRIFFLIX.postman_collection.json`, que contiene 13 peticiones para comprobar el funcionamiento de la API, tanto en casos de éxito como de error.

Para realizar las pruebas, se debe importar la colección en Postman e iniciar el servidor.

Para consultar, modificar o eliminar un anime existente, primero se debe crear mediante el POST y utilizar el ID generado. Para las pruebas de recursos inexistentes, se debe utilizar un ID que no esté registrado.

## ESLint

Se ha configurado ESLint para analizar el código JavaScript y detectar posibles errores.

Para ejecutar el análisis desde la carpeta backend:

```bash
npx eslint .
```

## Control de versiones

Durante el desarrollo del proyecto se ha utilizado Git y GitHub. Las funcionalidades se han desarrollado mediante ramas independientes, realizando commits y Pull Requests revisadas por el otro integrante antes de fusionar los cambios en la rama main.
