const store = JSON.parse(window.localStorage.getItem("users")) || [];

$("form").on("submit", function (event) {
  event.preventDefault();
  const serial = $(this).serialize();
  const dataParam = new URLSearchParams(serial);
  const data = Object.fromEntries(dataParam.entries());
  console.log(data);

  $(".text-danger").addClass("transparent");

  if (data.fullName.trim() === "") {
    $(".text-danger").removeClass("transparent").text("Please enter your name");
    return;
  }

  if (data.email.split("@").length < 2) {
    $(".text-danger")
      .removeClass("transparent")
      .text("Email format is invalid");
    return;
  }

  if (data.password.length < 6) {
    $(".text-danger")
      .removeClass("transparent")
      .text("The password is too short");
    return;
  }

  if (data.password !== data.confirmPassword) {
    $(".text-danger")
      .removeClass("transparent")
      .text("Password and Confirm Password do not match");
    return;
  }

  const userExist = store.find(
    (item) => item.email === data.email && item.password === data.password
  );
  if (userExist) {
    $(".text-danger").removeClass("transparent").text("Email already used.");
    return;
  }

  const { confirmPassword, ...cleanData } = data;
  store.push(cleanData);
  window.localStorage.setItem("users", JSON.stringify(store));
  window.localStorage.setItem("credential", JSON.stringify(cleanData));
  this.reset();
  window.location.href = "/index.html";
});
