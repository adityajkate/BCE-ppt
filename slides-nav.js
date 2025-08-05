(function () {
  // Configuration
  var prefix = 'slide-';
  var suffix = '.html';
  // If you change the number of slides, update this:
  var totalSlides = 18;

  // Determine current slide number from URL
  var m = location.pathname.match(/(?:^|\/)slide-(\d+)\.html$/i);
  var current = m ? parseInt(m[1], 10) : 1;

  function gotoSlide(n) {
    if (n < 1) n = 1;
    if (n > totalSlides) n = totalSlides;
    var nextHref = prefix + n + suffix;
    if (nextHref !== (prefix + current + suffix)) {
      location.href = nextHref;
    }
  }

  function next() { gotoSlide(current + 1); }
  function prev() { gotoSlide(current - 1); }

  // Prevent default on right-click and go to previous slide
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    prev();
  });

  // Left click anywhere that's not an interactive element = next
  document.addEventListener('click', function (e) {
    // Ignore clicks on links/buttons/inputs to avoid breaking UI
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'a' || tag === 'button' || tag === 'input' || tag === 'textarea' || tag === 'select' || e.defaultPrevented) return;
    if (e.button === 0) { // primary/left
      e.preventDefault();
      next();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    var el = document.activeElement;
    var tag = el && (el.tagName || '').toLowerCase();
    var editable = el && (el.isContentEditable || tag === 'input' || tag === 'textarea' || tag === 'select');
    if (editable) return;

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
      case 'Spacebar': // older browsers
        e.preventDefault();
        next();
        break;
      case 'ArrowLeft':
      case 'PageUp':
      case 'Backspace':
        e.preventDefault();
        prev();
        break;
      case 'Home':
        e.preventDefault();
        gotoSlide(1);
        break;
      case 'End':
        e.preventDefault();
        gotoSlide(totalSlides);
        break;
    }
  });

  // Optional: console hint shown once per session
  if (!sessionStorage.getItem('slideNavHintShown')) {
    sessionStorage.setItem('slideNavHintShown', '1');
    console.log('Navigation: Left click/Right arrow/PageDown/Space = Next, Right-click/Left arrow/PageUp/Backspace = Previous, Home/End = First/Last');
  }
})();