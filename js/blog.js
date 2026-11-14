/* Progressive enhancement: articles, contents and topic links remain plain HTML. */
(function () {
  'use strict';
  var filters = document.querySelectorAll('[data-blog-filter]');
  var cards = document.querySelectorAll('.blog-card[data-topic]');
  var status = document.querySelector('[data-blog-status]');
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var topic = button.getAttribute('data-blog-filter');
      var visible = 0;
      filters.forEach(function (other) {
        var active = other === button;
        other.classList.toggle('active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(function (card) {
        card.hidden = topic !== 'all' && card.getAttribute('data-topic') !== topic;
        if (!card.hidden) visible++;
      });
      if (status) status.textContent = visible + ' articles' + (topic === 'all' ? '' : ' in ' + topic);
    });
  });
  if (!navigator.clipboard || !window.isSecureContext) return;
  document.querySelectorAll('.blog-prose pre').forEach(function (block) {
    var code = block.querySelector('code');
    if (!code) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-code';
    button.textContent = 'Copy code';
    button.setAttribute('aria-label', 'Copy this code example');
    var feedback = document.createElement('span');
    feedback.className = 'sr-only';
    feedback.setAttribute('role', 'status');
    block.appendChild(button);
    block.appendChild(feedback);
    button.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
        feedback.textContent = 'Code copied to clipboard';
      } catch (_) {
        button.textContent = 'Select code to copy';
        feedback.textContent = 'Clipboard unavailable. Select the code and copy it manually.';
      }
      window.setTimeout(function () { button.textContent = 'Copy code'; feedback.textContent = ''; }, 2500);
    });
  });
})();
