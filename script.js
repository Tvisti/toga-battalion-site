const menuButton = document.getElementById('menuButton');
const sideNav = document.getElementById('sideNav');
const closeButton = document.getElementById('closeNav');
const navShade = document.getElementById('navShade');

function closeNavigation() {
  sideNav.classList.remove('open');
  navShade.classList.remove('visible');
  menuButton.setAttribute('aria-expanded', 'false');
}

function openNavigation() {
  sideNav.classList.add('open');
  navShade.classList.add('visible');
  menuButton.setAttribute('aria-expanded', 'true');
}

menuButton.addEventListener('click', () => {
  if (sideNav.classList.contains('open')) closeNavigation();
  else openNavigation();
});

closeButton.addEventListener('click', closeNavigation);
navShade.addEventListener('click', closeNavigation);

sideNav.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    closeNavigation();
    sideNav.querySelectorAll('a').forEach(item => item.classList.remove('selected'));
    link.classList.add('selected');
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeNavigation();
});

const mapCanvas = document.getElementById('mapCanvas');
const mapTabs = document.querySelectorAll('.map-tab');

mapTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    mapTabs.forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
    mapCanvas.dataset.view = tab.dataset.layer;
  });
});

const sections = document.querySelectorAll('main section[id]');
const sectionLinks = sideNav.querySelectorAll('a[href^="#"]');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(link => {
        link.classList.toggle('selected', link.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-25% 0px -65% 0px' });

  sections.forEach(section => observer.observe(section));
}
