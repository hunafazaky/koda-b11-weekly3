import { token } from "../api.config.js";
// Set header options
const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${token}`
  }
};

const url = new URL(window.location.href);
const movieId = url.searchParams.get("id");

console.log(movieId);

if (!movieId) {
  window.location.href = "/pages/movies/browse.html";
}

const response = await axios.get(
  `https://api.themoviedb.org/3/movie/${movieId}`,
  options
);

console.log(response.data);

const rating = response.data.adult ? "R" : "PG-13";
$("#movie-rating").text(rating);
$("#movie-title").text(response.data.title);
$("#movie-rating-info").text(`Rated ${rating}`);
$("#movie-synopsis").text(response.data.overview);

$("#movie-duration").text(
  `${Math.floor(response.data.runtime / 60)}h ${response.data.runtime % 60}m`
);

$("#movie-poster").attr(
  "src",
  `https://image.tmdb.org/t/p/original${response.data.poster_path}`
);

$("#movie-order").attr(
  "href",
  `/pages/movies/order.html?id=${response.data.id}`
);

const genreContainer = $("#movie-genre-container");
const genreOriginal = $("#movie-genre").contents();
response.data.genres.forEach((element) => {
  const genreTemp = genreOriginal.clone();
  genreContainer.append(genreTemp.text(element.name));
});
