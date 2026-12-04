(function () {
  var EMAIL = "design@kelseybones.co.uk";
  var row = document.querySelector(".work-row");
  var left = document.querySelector('[data-scroll="-1"]');
  var right = document.querySelector('[data-scroll="1"]');

  function update() {
    if (!row || !left || !right) return;
    left.disabled = row.scrollLeft <= 1;
    right.disabled = row.scrollLeft >= row.scrollWidth - row.clientWidth - 1;
  }
  function step(dir) {
    var card = row.querySelector(".work-card");
    var amount = (card ? card.offsetWidth : 300) + 20;
    row.scrollBy({ left: dir * amount, behavior: "smooth" });
  }
  if (row && left && right) {
    left.addEventListener("click", function () { step(-1); });
    right.addEventListener("click", function () { step(1); });
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    setTimeout(update, 400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve) {
      var ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      resolve();
    });
  }
  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    var timer;
    btn.addEventListener("click", function () {
      var show = function () {
        btn.textContent = btn.getAttribute("data-done");
        clearTimeout(timer);
        timer = setTimeout(function () { btn.textContent = btn.getAttribute("data-label"); }, 2000);
      };
      copyText(EMAIL).then(show, show);
    });
  });
})();
