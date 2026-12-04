// Runs before the page paints: the theme chosen on any *.xosting.net site (cookie), light otherwise.
(function () {
  var m = document.cookie.match(/(?:^|;\s*)xosting-theme=(light|dark)/);
  var theme = m ? m[1] : "light";
  document.documentElement.setAttribute("data-theme", theme);
})();
