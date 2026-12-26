(() => {
  const button = document.querySelector('.menu-trigger, header > button');
  const mobile = matchMedia('(max-width: 719px)');
  const threshold = 15;
  let anchor = 0;
  let hidden = false;

  function setHidden(value, position) {
    hidden = value;
    anchor = position;
    button.classList.toggle('menu-away', value);
  }

  function onScroll() {
    if (!mobile.matches) return;
    // Ignore elastic overscroll at either end of the page.
    const bottom = document.documentElement.scrollHeight - innerHeight;
    const y = Math.max(0, Math.min(scrollY, bottom));
    if (y === 0 || button.getAttribute('aria-expanded') === 'true') {
      setHidden(false, y);
      return;
    }
    anchor = hidden ? Math.max(anchor, y) : Math.min(anchor, y);
    if (Math.abs(y - anchor) >= threshold) setHidden(!hidden, y);
  }

  const reveal = () => setHidden(false, scrollY);
  button.addEventListener('focus', reveal);
  window.addEventListener('pageshow', reveal);
  mobile.addEventListener('change', reveal);
  window.addEventListener('scroll', onScroll, {passive: true});
  reveal();
})();
