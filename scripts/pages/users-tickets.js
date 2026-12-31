const ticketPopUp = $(".ticket-popup");
$(".hide-popup").on("click", function () {
  ticketPopUp.addClass("hide");
});

$(".show-popup").on("click", function () {
  ticketPopUp.removeClass("hide");
});
