const movies = [];

const list = (request, response) => {
    response.json(movies);
};

const getById = (request, response) => {
    const id = request.params.id

    const movie = movies.find(u => u.id === Number(id));

    response.json(movie)
}

const create = (request, response) => {
    const { id, title, description, year, genres, image, video } = request.body;

    const movie = {
        id,
        title,
        description,
        year, 
        genres,
        image,
        video
    };

    movies.push(movie)

    console.log("Lista atualizada de filmes:", movies);

    response.json(movie);
}

const update = (request, response) => {
    const id = request.params.id;

    const { title, description, year, genres, image, video } = request.body;

    const movieIndex = movies.findIndex((u) => u.id === Number(id));

    if (movieIndex < 0) {
        response.end("Filme não encontrado")
    }

    const movieUpdate = {
        id: Number(id),
        title,
        description,
        year,
        genres,
        image,
        video
    };

    movies[movieIndex] = movieUpdate;

    response.json(movieUpdate);
}

const remove = (request, response) => {
    const { id } = request.params;

    const movieIndex = movies.findIndex((u) => u.id === Number(id));

    if (movieIndex < 0) {
        response.end("Filme não encontrado.");
    };

    movies.splice(movieIndex, 1);

    response.end("Filme removido com sucesso.");
}

module.exports = {
    list,
    getById,
    create,
    update,
    remove
}