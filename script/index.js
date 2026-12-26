import "./nav.js";
import "./footer.js";
import { token } from "./api.config.js";

const url = "https://api.themoviedb.org/3/movie/now_playing";
const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${token}`
  }
};

const res = await fetch(url, options);
const data = await res.json();

const nowShowing4 = data.results.slice(0, 4);
console.log(nowShowing4);

const temp = document.querySelector("#movie-card");
const container = document.querySelector("#movie-container");

nowShowing4.forEach((item) => {
  const movieCard = temp.content.cloneNode(true);

  movieCard.querySelector("#movie-poster").src =
    `https://image.tmdb.org/t/p/original${item.poster_path}`;
  movieCard.querySelector("#movie-title").textContent = item.title;
  movieCard.querySelector("#movie-duration").append("-");
  movieCard.querySelector("#movie-synopsis").textContent = item.overview;
  movieCard.querySelector("#movie-ticket-price").append("-");

  container.append(movieCard);
});
