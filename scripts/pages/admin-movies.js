const dialog = $(".dialog-popup");
$(".hide-popup").on("click", function () {
  dialog.addClass("hide");
});

$(".show-popup").on("click", function () {
  dialog.removeClass("hide");
});
