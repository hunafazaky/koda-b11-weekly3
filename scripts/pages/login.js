const store = JSON.parse(window.localStorage.getItem("users")) || [];

$("form").on("submit", function (event) {
  event.preventDefault();
  const serial = $(this).serialize();
  const dataParam = new URLSearchParams(serial);
  const data = Object.fromEntries(dataParam.entries());
  console.log(data);
  console.log(store);

  const userExist = store.find(
    (item) => item.email === data.email && item.password === data.password
  );
  if (!userExist) {
    $(".text-danger").removeClass("transparent");
    return;
  }

  $(".text-danger").addClass("transparent");
  window.localStorage.setItem("credential", JSON.stringify(userExist));
  this.reset();
  window.location.href = "/index.html";
});
