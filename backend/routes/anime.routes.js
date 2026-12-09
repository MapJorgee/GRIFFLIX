const express = require('express');
const animeController = require('../controllers/anime.controller.js');
const router = express.Router();
router.get('/',animeController.listarAnimes);
router.get('/:id',animeController.buscarAnime);
router.post('/', animeController.crearAnime);
router.put('/:id',animeController.modificarAnime);
router.delete('/:id',animeController.eliminarAnime);
module.exports = router;
