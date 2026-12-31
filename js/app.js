const filters = document.querySelector('#filters');
const groups = document.querySelectorAll('#featured, #projects');
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const choice = button.textContent;
  for (const option of filters.children) {
    option.setAttribute('aria-pressed', String(option === button));
  }
  for (const group of groups) {
    for (const item of group.querySelectorAll('article')) {
      item.hidden = choice !== 'All' && item.dataset.category !== choice;
    }
    const empty = !group.querySelector('article:not([hidden])');
    // Keep the controls reachable when only an experiment matches.
    if (group.id === 'projects') group.hidden = empty;
    group.querySelector('.grid').hidden = empty;
    group.querySelector('h2').textContent = group.id === 'projects'
      ? 'Experiments & coursework' : choice === 'All' ? 'Selected work' : choice;
  }
});
