// import { token } from "/script/api.config.js";

requirejs(
  ["../config/require", "../config/api.config"],
  function (config, token) {
    requirejs(["components/nav"]);
    requirejs(["components/footer"]);

    const render = async function (params) {
      // Set header options
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${token}`
        }
      };

      const urls = {
        moviesAll: "https://api.themoviedb.org/3/discover/movie",
        moviesNowPlaying: "https://api.themoviedb.org/3/movie/now_playing",
        moviesUpcoming: "https://api.themoviedb.org/3/movie/upcoming"
      };

      // Get all movies
      const data = await Promise.allSettled(
        Object.values(urls).map((url) => {
          return fetch(url, options).then((res) => res.json());
        })
      );

      const cleanData = {};
      data
        .filter((item) => item.status === "fulfilled")
        .forEach((item, index) => {
          const prop = Object.keys(urls)[index];
          cleanData[prop] = item.value;
        });

      async function infoCards() {
        document.querySelector("#movies-count-all").textContent =
          cleanData.moviesAll.total_results;

        document.querySelector("#movies-count-upcoming").textContent =
          cleanData.moviesUpcoming.total_results;

        document.querySelector("#movies-count-ready").textContent =
          cleanData.moviesNowPlaying.total_results;
      }

      async function nowShowing() {
        // Get the important element
        const temp = document.querySelector("#movie-card");
        const container = document.querySelector("#movie-container");

        // Fetch of 4 movies
        const fetchMovieList = cleanData.moviesNowPlaying.results
          .slice(0, 4)
          .map((item) => {
            return fetch(
              `https://api.themoviedb.org/3/movie/${item.id}`,
              options
            ).then((res) => res.json());
          });

        let movies = await Promise.allSettled(fetchMovieList);
        movies = movies
          .filter((item) => item.status === "fulfilled")
          .map((item) => item.value);

        movies.forEach((item) => {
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
          movieCard.querySelector("#movie-synopsis").textContent =
            item.overview;

          // Display the Movie Price
          movieCard.querySelector("#movie-ticket-price").append("Rp -");
          movieCard.querySelector("#movie-get-ticket").href =
            `/pages/movies/order.html?id=${item.id}`;

          // Append all data to the container
          container.append(movieCard);
        });
      }

      await infoCards();
      await nowShowing();
    };

    render();
  }
);
