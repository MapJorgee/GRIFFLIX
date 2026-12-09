const express = require('express');
const animeController = require('../controllers/anime.controller.js');
const router = express.Router();
router.get('/',animeController.listarAnimes);
router.get('/:id',animeController.buscarAnime);
module.exports = router;
