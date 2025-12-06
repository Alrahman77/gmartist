// Wait exactly 3 seconds for the loader, then reveal the app with smooth fade.
// The loader fades out and becomes aria-hidden while the app becomes visible.

(function(){
  const loader = document.getElementById('loader');
  const app = document.getElementById('app');

  // Ensure initial states
  loader.style.opacity = '1';
  loader.style.visibility = 'visible';
  loader.setAttribute('aria-hidden', 'false');
  app.setAttribute('aria-hidden', 'true');

  // After 3 seconds, fade loader out and show app
  const SHOW_DELAY = 3000; // exactly 3s
  const FADE_DURATION = 600; // matches CSS transition

  setTimeout(() => {
    // Start fade out
    loader.style.transition = `opacity ${FADE_DURATION}ms cubic-bezier(.2,.9,.25,1), visibility ${FADE_DURATION}ms`;
    loader.style.opacity = '0';
    // After fade duration, hide loader and reveal app
    setTimeout(() => {
      loader.style.visibility = 'hidden';
      loader.setAttribute('aria-hidden', 'true');

      // Reveal app
      app.setAttribute('aria-hidden', 'false');
      app.style.opacity = '1';
      app.style.transform = 'translateY(0)';
      // Remove loader element after short delay to keep DOM clean
      setTimeout(() => {
        if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
      }, 600);
    }, FADE_DURATION);
  }, SHOW_DELAY);

  // Small enhancement: lazy-reveal images with fade-in when they load
  document.addEventListener('DOMContentLoaded', () => {
    const imgs = document.querySelectorAll('.art-img');
    imgs.forEach(img => {
      img.style.opacity = '0';
      img.style.transition = 'opacity 420ms ease, transform 420ms';
      if (img.complete) {
        img.style.opacity = '1';
      } else {
        img.addEventListener('load', () => {
          img.style.opacity = '1';
        }, { once: true });
        img.addEventListener('error', () => {
          // show a subtle placeholder background if image missing
          img.style.opacity = '1';
          img.style.objectFit = 'cover';
          img.style.background = 'linear-gradient(180deg, #f7f8fb, #fff)';
        }, { once: true });
      }
    });
  });
})();