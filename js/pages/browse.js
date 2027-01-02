requirejs(
  [
    "../config/require",
    "../config/api.config",
    "../services/genres",
    "../services/movies"
  ],
  function (config, api, fetchGenres, fetchMovies) {
    requirejs(["navbar"]);
    requirejs(["footer"]);

    // Get the important element
    const temp = document.querySelector("#movie-card");
    const container = document.querySelector("#movie-container");
    const pagination = document.querySelector("#pagination > div");

    async function main(params) {
      const movies = await fetchMovies();

      // Get URL and Params
      const url = new URL(window.location.href);
      const currentPage = url.searchParams.get("page") || 1;
      const limit = 9;
      const totalPage = Math.ceil(movies.length / limit);
      const offset = (currentPage - 1) * limit;

      movies.slice(offset, offset + limit).forEach((item) => {
        // Clone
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

      const aTemp = document.createElement("a");
      const paginationElipse = aTemp.cloneNode();
      paginationElipse.classList.add("pagination-elipse");
      paginationElipse.textContent = "...";
      if (parseInt(currentPage) < 4) {
        for (let i = 1; i < 6; i++) {
          const a = aTemp.cloneNode("a");
          a.setAttribute("href", `?page=${i}`);
          a.textContent = i;
          if (i === parseInt(currentPage)) a.classList.add("pagination-active");
          pagination.append(a);
        }
        const a = aTemp.cloneNode("a");
        a.setAttribute("href", `?page=${totalPage}`);
        a.textContent = totalPage;
        pagination.append(paginationElipse.cloneNode(true));
        pagination.append(a);
      } else if (parseInt(currentPage) > totalPage - 3) {
        const a = aTemp.cloneNode("a");
        a.setAttribute("href", `?page=1`);
        a.textContent = 1;
        pagination.append(a);
        pagination.append(paginationElipse.cloneNode(true));
        for (let i = totalPage - 4; i <= totalPage; i++) {
          const a = aTemp.cloneNode("a");
          a.setAttribute("href", `?page=${i}`);
          a.textContent = i;
          if (i === parseInt(currentPage)) a.classList.add("pagination-active");
          pagination.append(a);
        }
      } else {
        const first = aTemp.cloneNode("a");
        first.setAttribute("href", `?page=1`);
        first.textContent = 1;
        pagination.append(first);
        pagination.append(paginationElipse.cloneNode(true));
        for (
          let i = parseInt(currentPage) - 1;
          i <= parseInt(currentPage) + 1;
          i++
        ) {
          const a = aTemp.cloneNode("a");
          a.setAttribute("href", `?page=${i}`);
          a.textContent = i;
          if (i === parseInt(currentPage)) a.classList.add("pagination-active");
          pagination.append(a);
        }
        const last = aTemp.cloneNode("a");
        last.setAttribute("href", `?page=${totalPage}`);
        last.textContent = totalPage;
        pagination.append(paginationElipse.cloneNode(true));
        pagination.append(last);
      }
    }

    main();
  }
);
