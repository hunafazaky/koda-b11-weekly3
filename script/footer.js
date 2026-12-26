const footer1 = `
  <footer>
    <div class="foot-info">
      <div>
        <a href="/index.html" class="brand-logo">
          <img src="/assets/icons/logo-header.svg" alt="logo">
          <span>CinePop</span>
        </a>
        <p>Pick tonight's movie, choose your seat, and walk in <br>
          with a ticket already in your pocket.</p>
      </div>
      <div>
        <div class="foot-menulist">
          <span>EXPLORE</span>
          <a href="">Now Showing</a>
          <a href="">Browse all movies</a>
          <a href="/pages/auth/login.html">Log In</a>
          <a href="/pages/auth/register.html">Sign Up</a>
        </div>
        <div class="foot-menulist">
          <span>BOX OFFICE</span>
          <a href="/pages/admin/dashboard.html">Admin Panel</a>
          <a href="/pages/admin/schedules.html">Schedules</a>
        </div>
      </div>
    </div>
    <span class="foot-copy">
      @ 2026 CinePop.
    </span>
  </footer>
`;

const logo = "/assets/icons/logo-header.svg";
const menus = {
  explore: [
    {
      name: "Now showing",
      path: "/pages/movies/browse.html"
    },
    {
      name: "Browse all movies",
      path: "/pages/movies/browse.html"
    },
    {
      name: "Log in",
      path: "/pages/auth/login.html"
    },
    {
      name: "Sign up",
      path: "/pages/auth/register.html"
    }
  ],
  "box office": [
    {
      name: "Admin panel",
      path: "/pages/admin/dashboard.html"
    },
    {
      name: "Schedules",
      path: "/pages/admin/schedules.html"
    }
  ]
};

const footer = document.createElement("footer");
const body = document.querySelector("body");
const span = document.createElement("span");
const div = document.createElement("div");
const img = document.createElement("img");
const p = document.createElement("p");
const a = document.createElement("a");

// ==============================
// Creating Foot Info
// ==============================
const footInfo = div.cloneNode();
footInfo.classList.add("foot-info");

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

// Creating the 1st Div
const div1 = div.cloneNode();
div1.append(
  brand,
  (p.cloneNode().textContent =
    "Pick tonight's movie, choose your seat, and walk in with a ticket already in your pocket.")
);

// Creating the 2nd Div
const div2 = div.cloneNode();

for (const key in menus) {
  const footMenuList = div.cloneNode();
  footMenuList.classList.add("foot-menulist");

  const title = span.cloneNode();
  title.textContent = key.toUpperCase();

  footMenuList.append(title);

  menus[key].forEach((item) => {
    const temp = a.cloneNode();
    temp.textContent = item.name;
    temp.href = item.path;

    footMenuList.append(temp);
  });

  div2.append(footMenuList);
}

footInfo.append(div1, div2);

const footCopy = span.cloneNode();
footCopy.classList.add("foot-copy");
footCopy.textContent = `@${new Date().getFullYear()} CinePop`;

footer.append(footInfo, footCopy);
body.append(footer);

console.log(footer);
