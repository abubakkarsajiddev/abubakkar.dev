/**
 * Pinned horizontal scroll for homepage Featured Projects.
 * Uses native vertical scroll progress on desktop and native scroll-snap swipe on mobile.
 */
(function () {
  'use strict';

  var trackWrapper = document.querySelector('[data-projects-track-wrapper]');
  var stickyEl = document.querySelector('[data-projects-sticky]');
  var viewport = document.querySelector('[data-projects-viewport]');
  var track = document.querySelector('[data-projects-track]');
  var counterEl = document.querySelector('[data-projects-counter]');
  var hintEl = document.querySelector('[data-projects-hint]');
  var progressFill = document.querySelector('[data-projects-progress-fill]');

  if (!trackWrapper || !stickyEl || !viewport || !track) return;

  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var desktopQuery = window.matchMedia('(min-width: 900px) and (min-height: 580px)');

  var state = {
    pinned: false,
    sectionStart: 0,
    scrollDistance: 0,
    horizontalDistance: 0,
    viewportWidth: 0,
    cardCount: 0,
    lastIndex: -1,
    rafId: 0,
    measureRafId: 0
  };

  function clamp(value, min, max) {
    return value < min ? min : value > max ? max : value;
  }

  function formatIndex(num) {
    return num < 10 ? '0' + num : String(num);
  }

  function updateProgressUI(progress) {
    var total = state.cardCount || 1;
    var activeIndex = Math.min(total, Math.max(1, Math.round(progress * (total - 1)) + 1));

    if (counterEl && activeIndex !== state.lastIndex) {
      state.lastIndex = activeIndex;
      counterEl.textContent = 'projects [ ' + formatIndex(activeIndex) + ' / ' + formatIndex(total) + ' ]';
    }

    if (progressFill) {
      progressFill.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }
  }

  function render() {
    state.rafId = 0;

    if (!state.pinned || state.scrollDistance <= 0) {
      return;
    }

    var progress = clamp((window.scrollY - state.sectionStart) / state.scrollDistance, 0, 1);
    var translateX = -state.horizontalDistance * progress;

    track.style.transform = 'translate3d(' + translateX.toFixed(2) + 'px, 0, 0)';
    updateProgressUI(progress);
  }

  function scheduleRender() {
    if (!state.rafId) {
      state.rafId = requestAnimationFrame(render);
    }
  }

  function measure() {
    state.measureRafId = 0;

    var cards = track.querySelectorAll('.home-project');
    state.cardCount = cards.length;
    state.lastIndex = -1;

    if (reducedMotionQuery.matches) {
      state.pinned = false;
      state.horizontalDistance = 0;
      state.scrollDistance = 0;
      trackWrapper.style.height = '';
      track.style.transform = '';
      return;
    }

    if (!desktopQuery.matches) {
      state.pinned = false;
      state.horizontalDistance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      state.scrollDistance = 0;
      trackWrapper.style.height = '';
      track.style.transform = '';
      if (hintEl) hintEl.textContent = 'swipe to explore';
      var swipeProgress = state.horizontalDistance > 0
        ? clamp(viewport.scrollLeft / state.horizontalDistance, 0, 1)
        : 0;
      updateProgressUI(swipeProgress);
      return;
    }

    viewport.scrollLeft = 0;
    if (hintEl) hintEl.textContent = 'scroll to explore';

    var stickyStyles = window.getComputedStyle(stickyEl);
    var stickyTop = parseFloat(stickyStyles.top) || 76;
    var stickyHeight = stickyEl.offsetHeight;

    state.viewportWidth = viewport.clientWidth;
    state.horizontalDistance = Math.max(0, track.scrollWidth - state.viewportWidth);

    if (state.horizontalDistance <= 0) {
      state.pinned = false;
      state.scrollDistance = 0;
      trackWrapper.style.height = '';
      track.style.transform = '';
      updateProgressUI(0);
      return;
    }

    state.pinned = true;
    state.scrollDistance = state.horizontalDistance;
    trackWrapper.style.height = Math.ceil(stickyHeight + state.horizontalDistance) + 'px';

    var wrapperRect = trackWrapper.getBoundingClientRect();
    state.sectionStart = wrapperRect.top + window.scrollY - stickyTop;

    render();
  }

  function scheduleMeasure() {
    if (!state.measureRafId) {
      state.measureRafId = requestAnimationFrame(measure);
    }
  }

  function onViewportScroll() {
    if (state.pinned || reducedMotionQuery.matches || desktopQuery.matches) return;
    var maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth);
    var progress = maxScroll > 0 ? clamp(viewport.scrollLeft / maxScroll, 0, 1) : 0;
    updateProgressUI(progress);
  }

  function onTrackFocusIn(event) {
    if (!state.pinned || state.scrollDistance <= 0) return;

    var card = event.target && event.target.closest ? event.target.closest('.home-project') : null;
    if (!card) return;

    if (viewport.scrollLeft !== 0) {
      viewport.scrollLeft = 0;
    }

    var currentProgress = clamp((window.scrollY - state.sectionStart) / state.scrollDistance, 0, 1);
    var currentOffset = state.horizontalDistance * currentProgress;
    var cardLeft = card.offsetLeft;
    var cardRight = cardLeft + card.offsetWidth;

    if (cardLeft >= currentOffset && cardRight <= currentOffset + state.viewportWidth) {
      return;
    }

    var targetOffset = clamp(cardLeft - 24, 0, state.horizontalDistance);
    var targetScrollY = state.sectionStart + targetOffset;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  }

  window.addEventListener('scroll', scheduleRender, { passive: true });
  window.addEventListener('resize', scheduleMeasure, { passive: true });
  window.addEventListener('orientationchange', scheduleMeasure, { passive: true });
  viewport.addEventListener('scroll', onViewportScroll, { passive: true });
  track.addEventListener('focusin', onTrackFocusIn);

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', scheduleMeasure);
    desktopQuery.addEventListener('change', scheduleMeasure);
  } else if (typeof reducedMotionQuery.addListener === 'function') {
    reducedMotionQuery.addListener(scheduleMeasure);
    desktopQuery.addListener(scheduleMeasure);
  }

  if (typeof ResizeObserver === 'function') {
    var ro = new ResizeObserver(scheduleMeasure);
    ro.observe(viewport);
    ro.observe(track);
  }

  if (typeof MutationObserver === 'function') {
    var mo = new MutationObserver(scheduleMeasure);
    mo.observe(track, { childList: true });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleMeasure);
  }

  measure();
})();
