const dialogForm = $(".dialog-form");
const dialogConfirmation = $(".dialog-confirmation");
$(".hide-dialog-form").on("click", function () {
  dialogForm.addClass("hide");
});

$(".show-dialog-form").on("click", function () {
  dialogForm.removeClass("hide");
});

$(".hide-dialog-confirmation").on("click", function () {
  dialogConfirmation.addClass("hide");
});

$(".show-dialog-confirmation").on("click", function () {
  dialogConfirmation.removeClass("hide");
});
