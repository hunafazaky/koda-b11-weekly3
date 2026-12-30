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

$("#movie-duration").text(
  `${Math.floor(response.data.runtime / 60)}h ${response.data.runtime % 60}m`
);

$("#movie-poster").attr(
  "src",
  `https://image.tmdb.org/t/p/original${response.data.poster_path}`
);

$("#movie-detail").attr(
  "href",
  `/pages/movies/detail.html?id=${response.data.id}`
);

// Seat selection

// const render = function () {
//   const containerTemp = $(".seat-selected-list").clone();
//   selectedSeat.forEach((item) => {
//     const baadgeTemp = badgeOrigin.clone();
//     baadgeTemp.text(item.toUpperCase());
//     containerTemp.append(baadgeTemp);
//   });
//   container.replaceWith(containerTemp);
// };

let selectedSeat = [];
$(".seat").on("click", function () {
  // console.log(this.id);
  if ($(this).hasClass("taken")) return;

  if ($(this).hasClass("selected")) {
    $(this).removeClass("selected");
    selectedSeat = selectedSeat.filter((item) => item !== this.id);
    console.log(selectedSeat);
    // return;
  } else if (selectedSeat.length < 8) {
    $(this).addClass("selected");
    selectedSeat.push(this.id);
    console.log(selectedSeat);
    // return;
  }

  // console.log(container);
  const container = $(".seat-selected-list");
  const noSeat = $("#seat-not-selected");
  container.removeClass("hide");
  noSeat.addClass("hide");
  const badgeOrigin = $("template").contents();
  container.html("");
  if (selectedSeat.length > 0) {
    selectedSeat.forEach((item) => {
      const baadgeTemp = badgeOrigin.clone();
      baadgeTemp.text(item.toUpperCase());
      container.append(baadgeTemp);
    });
  } else {
    container.addClass("hide");
    noSeat.removeClass("hide");
  }
});
