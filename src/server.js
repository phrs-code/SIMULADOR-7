const express = require("express");

const moviesRoutes = require("./routes/movies.routes")

const app = express();

const PORT = 3333;

app.use(express.json());
app.use(moviesRoutes);


app.listen(PORT, () => {
    console.log(`API de filmes ouvindo a porta: ${PORT}`);
});