const adminSidebar = `<aside class="admin-navigation">
    <div class="admin-navigation-header">
      <p class="font-space fw-600 size-10 text-d9c text-uppercase letter-spacing-18">
        box office
      </p>
      <p class="font-baloo fw-700 size-20 text-dcd">CinePop</p>
    </div>
    <ul class="admin-navigation-menu">
      <li>
        <a href="/pages/admin/dashboard.html" class="text-with-icon">
          <span class="icon icon-layout"></span>
          Dashboard
        </a>
      </li>
      <li>
        <a href="/pages/admin/movies.html" class="text-with-icon">
          <span class="icon icon-film"></span>
          Movies
        </a>
        <span>50</span>
      </li>
      <li>
        <a href="/pages/admin/categories.html" class="text-with-icon">
          <span class="icon icon-grid"></span>
          Categories
        </a>
        <span>10</span>
      </li>
      <li>
        <a href="/pages/admin/studios.html" class="text-with-icon">
          <span class="icon icon-tv"></span>
          Studios
        </a>
        <span>2</span>
      </li>
      <li>
        <a href="/pages/admin/schedules.html" class="text-with-icon">
          <span class="icon icon-calendar"></span>
          Schedules
        </a>
        <span>42</span>
      </li>
      <li>
        <a href="/pages/admin/promos.html" class="text-with-icon">
          <span class="icon icon-percent"></span>
          Promos
        </a>
        <span>3</span>
      </li>
      <li>
        <a href="/pages/admin/bookings.html" class="text-with-icon">
          <span class="icon icon-tag"></span>
          Bookings
        </a>
        <span>4</span>
      </li>
      <li>
        <a href="/pages/admin/users.html" class="text-with-icon">
          <span class="icon icon-users"></span>
          Users
        </a>
        <span>2</span>
      </li>
    </ul>
    <p class="admin-navigation-footer size-12 text-9da text-with-icon">
      <span class="icon icon-shield"></span>
      Signed in as admin
    </p>
  </aside>`;
$("#admin-sidebar").replaceWith(adminSidebar);

const url = new URL(window.location.href);
$("li").each(function (el) {
  const menu = $(this).find("a");
  if (menu.attr("href") === url.pathname) {
    const count = $(this).find("> span");
    $(this).addClass("bg-a27");
    menu.addClass("text-202");

    if (count) {
      count.addClass("text-202", "bg-2c3x16");
    }
  }
});
