const addMoviePopUp = $(".dialog-popup");
$(".hide-popup").on("click", function () {
  addMoviePopUp.addClass("hide");
});

$(".show-popup").on("click", function () {
  addMoviePopUp.removeClass("hide");
});
