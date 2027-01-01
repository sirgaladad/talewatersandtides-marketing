// Keep the first-publication year and advance the end year without a new build.
(function () {
  'use strict';
  var year = Math.max(2027, new Date().getUTCFullYear());
  document.querySelectorAll('[data-copyright-year]').forEach(function (node) {
    node.textContent = '2026–' + year;
  });
})();
