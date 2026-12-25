export function displayNav() {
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
      path: "/pages/movies/browse.html",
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
      auth: "guest"
    }
  ];
  const url = new URL(window.location.href);
  const authStatus = url.pathname.split("/")[2] || "guest";

  const body = document.querySelector("body");
  const nav = document.createElement("nav");
  const a = document.createElement("a");
  const img = document.createElement("img");
  const span = document.createElement("span");
  const div = document.createElement("div");

  const selectedMenus = menus.filter((item) => {
    return item.auth === "all" || item.auth === authStatus;
  });

  // Brand Logo
  const brand = a.cloneNode();
  brand.href = "index.html";
  brand.classList.add("brand-logo");

  const brandImg = img.cloneNode();
  brandImg.src = logo;
  brandImg.alt = "brand-logo";

  const brandSpn = span.cloneNode();
  brandSpn.textContent = "CinePop";

  brand.append(brandImg, brandSpn);

  // Div Menu List
  const navMenulist = div.cloneNode();
  navMenulist.classList.add("nav-menulist");

  const navMenu = a.cloneNode();
  const navIcon = span.cloneNode();

  navMenu.append(navIcon);

  selectedMenus.forEach((menu, index) => {
    const temp = navMenu.cloneNode(true);
    temp.href = menu.path;

    if (menu.path === url.pathname) {
      temp.classList.add("active");
    }

    if (index === selectedMenus.length - 1) {
      temp.classList.add("btn", "nav-sp");
    } else {
      temp.classList.add("btn", "nav-menu");
    }

    temp.querySelector("span").classList.add("icon", menu.icon);
    temp.append(menu.name);
    navMenulist.append(temp);
  });

  nav.append(brand, navMenulist);
  body.prepend(nav);
}
