import { token } from "../api.config.js";
// Set header options
const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${token}`
  }
};

const urls = {
  moviesGenre: "https://api.themoviedb.org/3/genre/movie/list"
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

async function fetchData(pageNum, genres) {
  console.log("pagenum: ", pageNum);
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&sort_by=popularity.desc&page=${pageNum}${genres ? "&with_genres=" + genres : ""}`,
    options
  );
  return await res.json();
}

const container = document.querySelector("#movie-filter-genre-container");

async function genres() {
  console.log(cleanData.moviesGenre.genres);

  const movieFilterGenre = document.querySelector("#movie-filter-genre");

  cleanData.moviesGenre.genres.forEach((element) => {
    const temp = movieFilterGenre.cloneNode(true);
    temp.classList.remove("active");
    temp.querySelector("input").setAttribute("id", element.id);
    temp.querySelector("label").setAttribute("for", element.id);
    temp.querySelector("label").textContent = element.name;

    container.append(temp);
  });
}

async function movieShowing() {
  // Get the important element
  const temp = document.querySelector("#movie-card");
  const container = document.querySelector("#movie-container");
  const pagination = document.querySelector("#pagination > div");

  // Data config
  const currentUIPageMovies = [];
  const limitAPI = 20;
  const maxAPIPage = 500;
  let limitUI = 9;
  let dataNeeded = 9;
  let totalPage = 0;

  // Get URL and Params
  const url = new URL(window.location.href);
  const currentUIPage = url.searchParams.get("page") || 1;
  const startingMovieId = (currentUIPage - 1) * limitUI;
  let currentAPIPage = Math.floor(startingMovieId / limitAPI) + 1;
  let startingIndex = startingMovieId % limitAPI;

  do {
    console.log(currentUIPage);
    console.log(limitUI);
    console.log("Current: ", currentAPIPage);

    try {
      const data = await fetchData(currentAPIPage);
      console.log("data:", data);

      totalPage =
        data.total_pages > maxAPIPage
          ? Math.ceil((maxAPIPage * limitAPI) / limitUI)
          : Math.ceil(data.total_results / limitUI);

      console.log(data.total_pages);
      console.log(data.total_results / 6);
      console.log(totalPage);

      currentUIPageMovies.push(
        ...data.results.slice(startingIndex, startingIndex + dataNeeded)
      );
    } catch (error) {
      console.log(`Something occured! Error: ${error}`);
    }
    if (currentUIPageMovies.length < limitUI) {
      currentAPIPage++;
      startingIndex = 0;
      dataNeeded -= currentUIPageMovies.length;
    }
  } while (
    currentUIPageMovies.length < limitUI &&
    currentAPIPage <= maxAPIPage &&
    currentAPIPage <= data.total_pages
  );

  // Fetch of 4 movies
  const fetchMovieList = currentUIPageMovies.map((item) => {
    return fetch(`https://api.themoviedb.org/3/movie/${item.id}`, options).then(
      (res) => res.json()
    );
  });

  let movies = await Promise.allSettled(fetchMovieList);
  movies = movies
    .filter((item) => item.status === "fulfilled")
    .map((item) => item.value);

  movies.forEach((item) => {
    // Clone
    console.log(item);

    const movieCard = temp.content.cloneNode(true);
    // Get Elements
    const genreContainer = movieCard.querySelector("#movie-genre-container");
    const genreOriginal = movieCard.querySelector(".movie-genre");

    // Remove unused element
    if (genreOriginal) genreOriginal.remove();

    // Count the undisplayed genres
    const moreGenresCount = item.genres.length > 2 ? item.genres.length - 2 : 0;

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
  if (parseInt(currentUIPage) < 4) {
    for (let i = 1; i < 6; i++) {
      const a = aTemp.cloneNode("a");
      a.setAttribute("href", `?page=${i}`);
      a.textContent = i;
      if (i === parseInt(currentUIPage)) a.classList.add("pagination-active");
      pagination.append(a);
    }
    const a = aTemp.cloneNode("a");
    a.setAttribute("href", `?page=${totalPage}`);
    a.textContent = totalPage;
    pagination.append(paginationElipse.cloneNode(true));
    pagination.append(a);
  } else if (parseInt(currentUIPage) > totalPage - 3) {
    const a = aTemp.cloneNode("a");
    a.setAttribute("href", `?page=1`);
    a.textContent = 1;
    pagination.append(a);
    pagination.append(paginationElipse.cloneNode(true));
    for (let i = totalPage - 4; i <= totalPage; i++) {
      const a = aTemp.cloneNode("a");
      a.setAttribute("href", `?page=${i}`);
      a.textContent = i;
      if (i === parseInt(currentUIPage)) a.classList.add("pagination-active");
      pagination.append(a);
    }
  } else {
    const first = aTemp.cloneNode("a");
    first.setAttribute("href", `?page=1`);
    first.textContent = 1;
    pagination.append(first);
    pagination.append(paginationElipse.cloneNode(true));
    for (
      let i = parseInt(currentUIPage) - 1;
      i <= parseInt(currentUIPage) + 1;
      i++
    ) {
      const a = aTemp.cloneNode("a");
      a.setAttribute("href", `?page=${i}`);
      a.textContent = i;
      if (i === parseInt(currentUIPage)) a.classList.add("pagination-active");
      pagination.append(a);
    }
    const last = aTemp.cloneNode("a");
    last.setAttribute("href", `?page=${totalPage}`);
    last.textContent = totalPage;
    pagination.append(paginationElipse.cloneNode(true));
    pagination.append(last);
  }
}

// let selectedGenre = [];
// container.addEventListener("click", (event) => {
//   if (
//     event.target.closest("span[id='movie-filter-genre']") &&
//     event.target.hasAttribute("id")
//   ) {
//     console.log(event.target.getAttribute("id"));
//   }
// });

await genres();
await movieShowing();
