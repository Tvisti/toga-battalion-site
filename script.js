const menuButton = document.getElementById('menuToggle');
const navigation = document.getElementById('nav');

if (menuButton && navigation) {
  const closeMenu = () => {
    if (!navigation.classList.contains('open')) return;

    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', event => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });

  const pageSections = [...document.querySelectorAll('main section[id]')];
  const navigationLinks = [...navigation.querySelectorAll('a[href^="#"]')];

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navigationLinks.forEach(link => {
          const isActive = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', isActive);
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });

    pageSections.forEach(section => sectionObserver.observe(section));
  }
}
