define(function (params) {
  const credential = JSON.parse(window.localStorage.getItem("credential"));

  const logo = "/assets/images/brand-logo.png";
  const menus = [
    {
      icon: "film",
      name: "Now Showing",
      path: "/index.html",
      auth: "all"
    },
    {
      icon: "search",
      name: "Search movies",
      path: "/pages/movies/browse.html",
      auth: "all"
    },
    {
      icon: "log-in",
      name: "Log in",
      path: "/pages/auth/login.html",
      auth: "Guest"
    },
    {
      icon: "tag",
      name: "My tickets",
      path: "/pages/users/tickets.html",
      auth: "Customer"
    },
    {
      icon: "layout",
      name: "Admin panel",
      path: "/pages/admin/dashboard.html",
      auth: "Admin"
    },
    {
      icon: "user-plus",
      name: "Sign up",
      path: "/pages/auth/register.html",
      auth: "Guest",
      sp: true
    }
  ];

  const url = new URL(window.location.href);
  const body = document.querySelector("body");
  const span = document.createElement("span");
  const nav = document.createElement("nav");
  const div = document.createElement("div");
  const img = document.createElement("img");
  const a = document.createElement("a");
  const button = document.createElement("button");

  let authStatus = "";
  if (credential === null) authStatus = "Guest";
  else if (credential.email === "admin@user.com") authStatus = "Admin";
  else authStatus = "Customer";

  const selectedMenus = menus.filter((item) => {
    return item.auth === "all" || item.auth === authStatus;
  });

  // ==============================
  // Creating Brand Logo
  // ==============================
  const brand = a.cloneNode();
  brand.href = "/index.html";
  brand.classList.add("brand-logo");
  const brandImg = img.cloneNode();
  brandImg.src = logo;
  brandImg.alt = "brand-logo";
  const brandSpn = span.cloneNode();
  brandSpn.textContent = "CinePop";

  brand.append(brandImg, brandSpn);

  // ==============================
  // Creating Template for Menu List
  // ==============================
  const navMenulist = div.cloneNode();
  navMenulist.classList.add("nav-menulist");
  const navMenu = a.cloneNode();
  const navIcon = span.cloneNode();
  navMenu.append(navIcon);

  // ==============================
  // Adding Menu into Menu List
  // ==============================
  selectedMenus.forEach((menu) => {
    const temp = navMenu.cloneNode(true);
    temp.href = menu.path;

    if (menu.path === url.pathname) {
      temp.classList.add("active");
    }

    if (menu.sp) {
      temp.classList.add("btn", "nav-sp");
    } else {
      temp.classList.add("btn", "nav-menu");
    }

    temp.querySelector("span").classList.add("icon", "icon-" + menu.icon);
    temp.append(menu.name);
    navMenulist.append(temp);
  });

  if (authStatus === "Admin" || authStatus === "Customer") {
    const btn = button.cloneNode();
    btn.type = "button";
    btn.classList.add("btn-user");

    const profilePict = div.cloneNode();
    profilePict.classList.add("text-2c3");
    profilePict.textContent = credential.fullName[0].toUpperCase();

    const infoName = span.cloneNode();
    infoName.classList.add("text-dcd");
    infoName.textContent = credential.fullName;

    const infoAuth = span.cloneNode();
    infoAuth.classList.add("text-d9c");
    infoAuth.textContent = authStatus;

    const profileInfo = div.cloneNode();
    profileInfo.append(infoName, infoAuth);

    const profileIcon = span.cloneNode();
    profileIcon.classList.add(
      "icon",
      "icon-chevron-down",
      "icon-mono",
      "text-c1c"
    );

    const xx = div.cloneNode();
    xx.classList.add("w-15", "h-15");
    xx.append(profileIcon);

    btn.append(profilePict, profileInfo, xx);
    navMenulist.append(btn);

    // <a href="/pages/users/profile-nav-popup.html" class="btn-user">
    //   <div class="text-2c3">A</div>
    //   <div>
    //     <span class="text-dcd">Administrator</span>
    //     <span class="text-d9c">ADMIN</span>
    //   </div>
    //   <div class="text-c1c">
    //     <img src="/assets/icons/point-down.svg" alt="icon">
    //   </div>
    // </a>
  }

  const profilePopUp = div.cloneNode();
  profilePopUp.classList.add("profile-popup", "hide");

  const toProfileMenu = a.cloneNode();
  toProfileMenu.href = "/pages/users/profile.html";
  toProfileMenu.classList.add(
    "font-space",
    "fw-600",
    "size-14",
    "text-dcd",
    "bg-a27blur-24",
    "text-with-icon"
  );

  const iconUser = span.cloneNode();
  iconUser.classList.add("icon", "icon-user");
  toProfileMenu.append(iconUser, "Profile");

  const toLogOut = a.cloneNode();
  toLogOut.href = "#";
  toLogOut.setAttribute("id", "logout");
  toLogOut.classList.add(
    "font-space",
    "fw-600",
    "size-14",
    "text-dcd",
    "text-with-icon"
  );

  const iconLogOut = span.cloneNode();
  iconLogOut.classList.add("icon", "icon-log-out");
  toLogOut.append(iconLogOut, "Logout");

  profilePopUp.append(toProfileMenu, toLogOut);

  {
    /* <div class="profile-popup">
  <a
    href="/pages/users/profile.html"
    class="font-space fw-600 size-14 text-dcd bg-a27blur-24 text-with-icon"
  >
    <span class="icon icon-user"></span>
    Profile
  </a>
  <a class="font-space fw-600 size-14 text-dcd text-with-icon">
    <span class="icon icon-log-out"></span>
    Logout
  </a>
</div> */
  }

  const burgerBtn = button.cloneNode();
  burgerBtn.classList.add("icon", "icon-menu", "icon-mono", "mini-burger");

  // ==============================
  // Appending Brand Logo and Menu List into Navbar
  // ==============================
  nav.append(brand, navMenulist, burgerBtn);

  // ==============================
  // Triggering an overlay
  // ==============================
  const overlayNavContainer = div.cloneNode();
  overlayNavContainer.classList.add("overlay-container", "hide");

  burgerBtn.addEventListener("click", () => {
    overlayNavContainer.classList.toggle("hide");
    burgerBtn.classList.toggle("icon-menu");
    burgerBtn.classList.toggle("icon-x");
    navMenulist.classList.toggle("show");
  });

  // ==============================
  // Appending Navbar into Body
  // ==============================
  body.prepend(nav);
  body.append(profilePopUp, overlayNavContainer);

  // ==============================
  // Action when the button clicked
  // ==============================
  const userMenu = document.querySelector(".btn-user");
  if (userMenu) {
    userMenu.addEventListener("click", () => {
      profilePopUp.classList.toggle("hide");
    });
  }

  document.querySelector("#logout").addEventListener("click", () => {
    const confirmation = window.confirm("Do you want to remove Sign In data?");
    if (confirmation) {
      window.localStorage.removeItem("credential");
      window.location.href = "/pages/auth/login.html";
    }
  });
});
