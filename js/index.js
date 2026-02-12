(function () {
  'use strict';

  var SLIDER_INTERVAL_MS = 5000;

  function initHeroSlider() {
    var slider = document.querySelector('.hero__slider');
    if (!slider) return;

    var slides = slider.querySelectorAll('.hero__slide');
    var prevBtn = document.querySelector('.hero__slider-btn--prev');
    var nextBtn = document.querySelector('.hero__slider-btn--next');
    var total = slides.length;
    var current = 0;
    var intervalId = null;

    function goTo(index) {
      if (index < 0) index = total - 1;
      if (index >= total) index = 0;
      current = index;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('hero__slide--active', i === current);
      });
      resetInterval();
    }

    function next() {
      goTo(current + 1);
    }

    function prev() {
      goTo(current - 1);
    }

    function startInterval() {
      intervalId = setInterval(next, SLIDER_INTERVAL_MS);
    }

    function resetInterval() {
      if (intervalId) clearInterval(intervalId);
      startInterval();
    }

    if (prevBtn) prevBtn.addEventListener('click', prev);
    if (nextBtn) nextBtn.addEventListener('click', next);

    startInterval();

    // Pause on hover/focus for accessibility
    var overlay = document.querySelector('.hero__overlay');
    if (overlay) {
      overlay.addEventListener('mouseenter', function () {
        if (intervalId) clearInterval(intervalId);
        intervalId = null;
      });
      overlay.addEventListener('mouseleave', function () {
        if (!intervalId) startInterval();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroSlider);
  } else {
    initHeroSlider();
  }
})();
