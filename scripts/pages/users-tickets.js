const ticketPopUp = $(".ticket-popup");
$(".exit-popup").on("click", function () {
  ticketPopUp.addClass("hide");
});

$(".show-popup").on("click", function () {
  ticketPopUp.removeClass("hide");
});
