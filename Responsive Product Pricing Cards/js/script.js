// Billing toggle: prices live in data-monthly / data-yearly attributes in the HTML,
// so no numbers are repeated here.
(function () {
  "use strict";

  var buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
  };
  var prices = document.querySelectorAll(".price");
  var units = document.querySelectorAll(".unit");

  function format(value) {
    return Number(value).toLocaleString("en-IN");
  }

  function setPeriod(period) {
    prices.forEach(function (p) {
      p.textContent = format(p.dataset[period]);
    });
    units.forEach(function (u) {
      u.textContent = period === "monthly" ? "per month" : "per year";
    });
    Object.keys(buttons).forEach(function (key) {
      buttons[key].setAttribute("aria-pressed", String(key === period));
      buttons[key].classList.toggle("active", key === period);
    });
  }

  buttons.monthly.addEventListener("click", function () { setPeriod("monthly"); });
  buttons.yearly.addEventListener("click", function () { setPeriod("yearly"); });

  setPeriod("monthly");
})();
