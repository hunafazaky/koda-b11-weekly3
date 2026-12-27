const logo = "/assets/icons/logo-header.svg";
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
    path: "/pages/guest/browse.html",
    auth: "all"
  },
  {
    icon: "log-in",
    name: "Log in",
    path: "/pages/auth/login.html",
    auth: "guest"
  },
  {
    icon: "user-plus",
    name: "Sign up",
    path: "/pages/auth/register.html",
    auth: "guest",
    sp: true
  }
];
const url = new URL(window.location.href);
const authStatus = url.pathname.split("/")[2] || "guest";

console.log(authStatus);

const body = document.querySelector("body");
const span = document.createElement("span");
const nav = document.createElement("nav");
const div = document.createElement("div");
const img = document.createElement("img");
const a = document.createElement("a");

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

// ==============================
// Appending Brand Logo and Menu List into Navbar
// ==============================
nav.append(brand, navMenulist);

// ==============================
// Appending Navbar into Body
// ==============================
body.prepend(nav);
