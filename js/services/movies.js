define(function () {
  return async function fetchGenre(params) {
    const res = await fetch("/stores/movies.json");
    const data = await res.json();
    return data;
  };
});
