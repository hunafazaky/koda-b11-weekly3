// const nav = `
//   <nav id="navbar">
//     <a href="/index.html" class="brand-logo">
//       <img src="/assets/icons/logo-header.svg" alt="logo">
//       <span>CinePop</span>
//     </a>
//     <div class="nav-menu">
//       <a href="/index.html" class="btn-40 bg-a27x icon-film">Now Showing</a>
//       <a href="/pages/movies/browse.html" class="btn-40 text-c1c icon-search">Search movies</a>
//       <a href="/pages/auth/login.html" class="btn-40 text-c1c icon-login">Log In</a>
//       <a href="/pages/auth/register.html" class="btn-30 bg-a27 icon-signup">Sign Up</a>
//     </div>
//   </nav>
// `;

const allNavMenus = [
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

const nav = document.createElement("nav");
const a = document.createElement("a");
const img = document.createElement("img");
const span = document.createElement("span");
const div = document.createElement("div");

const navMenu = allNavMenus.filter((item) => {
  return item.auth === "all" || item.auth === authStatus;
});

console.log(navMenu);

export default nav;
