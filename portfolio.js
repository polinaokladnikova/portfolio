// Between the two design widths, retain the proportions of the nearest layout.
function fitLayout() {
  const width = document.documentElement.clientWidth;
  const mobile = window.matchMedia('(max-width:719px)').matches;
  const section = document.querySelector(mobile ? '.mobile' : '.desktop');
  const designWidth = mobile ? (section.classList.contains('projects-mobile') ? width : 402) : Math.max(width, 1272);
  section.style.width = designWidth + 'px';
  section.style.zoom = width / designWidth;
}
fitLayout();
window.addEventListener('resize', fitLayout);

const trigger = document.querySelector('.menu-trigger');
const menu = document.querySelector('.menu');
function showMenu(open) {
  trigger.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
}
trigger.addEventListener('click', () => showMenu(menu.hidden));
document.addEventListener('click', event => {
  if (!trigger.contains(event.target) && !menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    showMenu(false);
    trigger.focus();
  }
});

const desktopPointer = matchMedia('(min-width:720px) and (hover:hover) and (pointer:fine)');
for (const target of document.querySelectorAll('.desktop .project-link, .desktop .portrait')) {
  const badge = new Image();
  badge.src = target.matches('.portrait') ? 'assets/its-me.png' : 'assets/see-case.png';
  badge.alt = '';
  badge.className = 'portfolio-cursor';
  badge.hidden = true;
  document.body.append(badge);

  function hideBadge() {
    badge.hidden = true;
    target.classList.remove('cursor-visible');
  }
  function positionBadge(event) {
    if (!desktopPointer.matches || event.pointerType !== 'mouse' || !badge.naturalWidth) {
      hideBadge();
      return;
    }
    badge.style.transform = 'translate(' + event.clientX + 'px,' + event.clientY + 'px)';
    badge.hidden = false;
    target.classList.add('cursor-visible');
  }
  target.addEventListener('pointerenter', positionBadge);
  target.addEventListener('pointermove', positionBadge);
  target.addEventListener('pointerleave', hideBadge);
  window.addEventListener('blur', hideBadge);
  window.addEventListener('pagehide', hideBadge);
  desktopPointer.addEventListener('change', hideBadge);
}

for (const card of document.querySelectorAll('[data-passport]')) {
  card.addEventListener('click', event => {
    if (!event.target.closest('a') && !window.getSelection().toString()) card.querySelector('a').click();
  });
}

const mobileTitle = document.querySelector('.projects-mobile .layout-90');
if (mobileTitle) {
  function fitTitle() {
    if (!mobileTitle.clientWidth) return;
    const lineWidth = mobileTitle.firstElementChild.offsetWidth;
    const scale = Math.min(1, (mobileTitle.clientWidth - 1) / lineWidth);
    mobileTitle.style.setProperty('--title-scale', scale);
  }
  new ResizeObserver(fitTitle).observe(mobileTitle);
  document.fonts.ready.then(fitTitle);
}
