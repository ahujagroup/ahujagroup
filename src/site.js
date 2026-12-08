const menuButton = document.querySelector('.nav-toggle');
const menu = document.querySelector('#main-navigation');

if (menuButton && menu) {
  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  const desktop = window.matchMedia('(width > 51rem)');
  desktop.addEventListener('change', () => setMenu(false));
}

const filters = document.querySelector('.project-filters');

if (filters) {
  const projects = [...document.querySelectorAll('[data-project-category]')];
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const status = filters.querySelector('[role="status"]');

  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const selected = event.target.closest('[data-filter]');
    if (!selected) return;

    const category = selected.dataset.filter;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === selected));
    let visibleProjects = 0;
    for (const project of projects) {
      project.hidden = Boolean(category && project.dataset.projectCategory !== category);
      if (!project.hidden) visibleProjects += 1;
    }
    status.textContent = `${visibleProjects} ${visibleProjects === 1 ? 'project' : 'projects'} shown`;
  });
}
