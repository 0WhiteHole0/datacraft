// Счётчик кликов по контактным ссылкам в демо-версии.
// Без аккаунта и без cookies: каждый клик увеличивает публичный счётчик,
// а посмотреть числа можно по ссылкам из README.
(function () {
  "use strict";
  var NS = "datacraft-demo-2026";
  var API = "https://abacus.jasoncameron.dev/hit/" + NS + "/";

  function count(key) {
    var url = API + encodeURIComponent(key) + "?t=" + Date.now();
    // keepalive: запрос успевает уйти до перехода на другую страницу
    if (window.fetch) {
      try {
        fetch(url, { mode: "no-cors", keepalive: true });
        return;
      } catch (e) {}
    }
    var img = new Image();
    img.src = url;
  }

  document.addEventListener("click", function (event) {
    var el = event.target;
    var link = el && el.closest ? el.closest("a[data-track]") : null;
    if (!link) return;
    count(link.getAttribute("data-track"));
  });
})();
