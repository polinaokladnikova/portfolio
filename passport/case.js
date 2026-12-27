const menu = document.querySelector('#chapters');
const trigger = document.querySelector('header button');
const rail = document.querySelector('.rail');
let stops = [];
let offset = 0;
function closeMenu(){
  menu.hidden = true;
  trigger.setAttribute('aria-expanded','false');
}
trigger.onclick = () => {
  menu.hidden = !menu.hidden;
  trigger.setAttribute('aria-expanded', String(!menu.hidden));
};
function highlight(){
  const end = document.documentElement.scrollHeight - innerHeight;
  const position = scrollY + offset;
  Array.from(rail.children).forEach((link,index) => {
    const start = index === 0 ? 0 : stops[index];
    const finish = stops[index+1] ?? end + offset;
    const fraction = (position - start) / Math.max(1, finish - start);
    const progress = scrollY >= end - 1 ? 1 : Math.min(1,Math.max(0,fraction));
    link.style.setProperty('--fill', (progress * 100) + '%');
  });
  const current = Math.max(0, stops.findLastIndex(y => y <= scrollY + offset + 5));
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    if(link.hash === '#chapter-'+current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
const playback = new IntersectionObserver(entries => {
  for (const {target: video, isIntersecting} of entries) {
    if (!isIntersecting) {
      video.pause();
      continue;
    }
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => {});
  }
});
document.querySelectorAll('video').forEach(video => playback.observe(video));

function layout(){
  const mobile = matchMedia('(max-width:719px)').matches;
  const width = document.documentElement.clientWidth;
  const header = document.querySelector('.case-header');
  const headerWidth = Math.max(width,1272);
  header.style.width = headerWidth + 'px';
  header.style.zoom = width / headerWidth;
  const scale = mobile ? width / 402 : Math.min(1,width / 1600);
  const page = document.querySelector(mobile ? '.phone' : '.wide');
  page.style.zoom = scale;
  page.style.setProperty('--screen', width/scale+'px');
  const railHeight = rail.offsetHeight || 371;
  rail.style.zoom = Math.min(scale,Math.max(0.25,(innerHeight-60)/railHeight));
  rail.style.top = Math.min(186*scale, Math.max(12,innerHeight-railHeight*scale-12))/Number(rail.style.zoom)+'px';
  stops = page.dataset.stops.split(',').map(y => Number(y)*scale);
  offset = mobile ? 66 : 22*scale;
  for(const text of page.querySelectorAll('.copy')){
    text.style.transform = '';
    const line = parseFloat(getComputedStyle(text).lineHeight);
    const overflow = text.scrollHeight - text.clientHeight;
    const ratio = overflow > line * 0.5 ? text.clientHeight / text.scrollHeight : 1;
    if(ratio<1) text.style.transform='scale('+ratio+')';
  }
  highlight();
}
function navigate(){
  const index = Number(location.hash.split('-')[1]);
  if(stops[index] !== undefined) window.scrollTo({
    top: index === 0 ? 0 : stops[index] - offset,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
}
for(const link of document.querySelectorAll('nav a[href^="#"]')){
  link.onclick = event => {
    event.preventDefault();
    if (event.detail > 0) link.blur();
    closeMenu();
    history.pushState(null,'',link.hash);
    navigate();
  };
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()});
window.addEventListener('resize',layout);
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('hashchange',navigate);
layout();
if(location.hash)navigate();
