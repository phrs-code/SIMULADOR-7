const { Router } = require("express");

const moviesController = require("../controllers/movies.controllers")

const routes = Router();

routes.get("/movies", moviesController.list);

routes.post("/movies", moviesController.create);

routes.get("/movies/:id", moviesController.getById);

routes.put("/movies/:id", moviesController.update);

routes.delete("/movies/:id", moviesController.remove);

module.exports = routes;
