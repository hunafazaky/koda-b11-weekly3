// import { token } from "/script/api.config.js";

requirejs(
  [
    "../config/require",
    "../config/api.config",
    "../services/genres",
    "../services/movies"
  ],
  function (config, token, fetchGenres, fetchMovies) {
    requirejs(["components/nav"]);
    requirejs(["components/footer"]);

    // Get elements
    const temp = document.querySelector("#movie-card");
    const container = document.querySelector("#movie-container");

    const render = async function (params) {
      const movies = await fetchMovies();
      // const genres = await fetchGenres();

      // Get 4 showing
      const pick4 = movies
        .filter((movie) => movie.showing === true)
        .slice(0, 4);
      console.log(pick4);

      // Render the 4 showing
      pick4.forEach((item) => {
        // Clone Template
        const movieCard = temp.content.cloneNode(true);
        // Get Elements
        const genreContainer = movieCard.querySelector(
          "#movie-genre-container"
        );
        const genreOriginal = movieCard.querySelector(".movie-genre");

        // Remove unused element
        if (genreOriginal) genreOriginal.remove();

        // Count the undisplayed genres
        const moreGenresCount =
          item.genres.length > 2 ? item.genres.length - 2 : 0;

        // Display only 2 genres
        item.genres.slice(0, 2).forEach((element) => {
          const genreTemp = genreOriginal.cloneNode(true);
          genreTemp.append(element.name);

          genreContainer.append(genreTemp);
        });

        // Display the undisplayed genres count
        if (moreGenresCount) {
          const genreTemp = genreOriginal.cloneNode(true);
          genreTemp.textContent = "+" + moreGenresCount;
          genreContainer.append(genreTemp);
        }

        // Display the rating
        movieCard.querySelector("#movie-rating").textContent = item.adult
          ? "R"
          : "PG-13";

        // Display the Poster
        movieCard.querySelector("#movie-poster").src =
          `https://image.tmdb.org/t/p/original${item.poster_path}`;

        // Display the Movie Title
        movieCard.querySelector("#movie-title").textContent = item.title;
        movieCard.querySelector("#movie-title").href =
          `/pages/movies/detail.html?id=${item.id}`;

        // Display the Movie Duration
        movieCard
          .querySelector("#movie-duration")
          .append(`${Math.floor(item.runtime / 60)}h ${item.runtime % 60}m`);

        // Display the Movie Synopsis
        movieCard.querySelector("#movie-synopsis").textContent = item.overview;

        // Display the Movie Price
        movieCard.querySelector("#movie-ticket-price").append("Rp -");
        movieCard.querySelector("#movie-get-ticket").href =
          `/pages/movies/order.html?id=${item.id}`;

        // Append all data to the container
        container.append(movieCard);
      });
    };

    render();
  }
);
