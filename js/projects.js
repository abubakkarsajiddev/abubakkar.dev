/**
 * Accessible progressive enhancement for the static project listing.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var filterBar = document.querySelector('[data-filter-bar]');
    var grid = document.querySelector('[data-projects-grid]');
    if (!filterBar || !grid) return;

    var buttons = filterBar.querySelectorAll('.filter-btn');
    var cards = grid.querySelectorAll('.project-card');
    var pending;
    var status = document.querySelector('[data-project-filter-status]');

    function setActive(btn) {
      buttons.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    }

    function filter(category) {
      grid.classList.add('filtering');
      clearTimeout(pending);
      pending = setTimeout(function () {
        var visible = 0;
        cards.forEach(function (card) {
          var cats = (card.getAttribute('data-category') || '').split(' ');
          card.hidden = category !== 'all' && cats.indexOf(category) === -1;
          if (!card.hidden) visible++;
        });
        grid.classList.remove('filtering');
        if (status) status.textContent = visible + ' projects shown';
      }, 150);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        setActive(btn);
        filter(cat);
      });
    });
  });
})();
