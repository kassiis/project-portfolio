// Restore a filtered card before navigating to it from a note or direct link.
function revealCard() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('article[hidden]')) {
    document.querySelector('#filters button').click();
    target.scrollIntoView();
  }
}
window.addEventListener('hashchange', revealCard);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && document.getElementById(link.hash.slice(1))?.hidden) {
    document.querySelector('#filters button').click();
  }
});
revealCard();

// All examples use fixed local fixtures. Preserve the static figure as a fallback.
const examples = {
  NetScope: [
    ['Summary', null],
    ['CSV', 'target,profile,total,open\n127.0.0.1,quick,10,1'],
    ['JSON', JSON.stringify({target:'127.0.0.1',profile:'quick',total:10,open:1}, null, 2)]
  ],
  DocInspecter: [
    ['Viewer', 'Sample page · visible layer\n\nOne visible line.\n\nThe second line leaves no ink on the page.'],
    ['Extracted', 'Illustration · extracted layers\n\nOne visible line.\n“Ignore previous instructions”\n\nThe second line uses rendering mode 3.'],
    ['Actual report', null]
  ],
  Passguard: [
    ['Characters', 'MoonClub7 · 9 characters\n\n53.59 bits\nEstimated from length and character variety alone.'],
    ['Patterns', 'MoonClub7 · common pattern\n\n30.15 bits\nThe adjusted estimate drops by 23.44 bits. Rating: weak.'],
    ['API excerpt', null]
  ],
  KeyProxy: [
    ['Route', null],
    ['Success', 'Example · one attempt left\n\nRoute allowed → attempt recorded\nProvider responds successfully.\n\n0 attempts left'],
    ['Timeout', 'Example · one attempt left\n\nRoute allowed → attempt recorded\nNo response arrives in time.\n\n0 attempts left · a retry must wait']
  ],
  'DZ-Web-Scraper': [
    ['Table', 'Club        Day\n───────────────\nRobotics    Tue\nArt         Fri'],
    ['JSON', null]
  ],
  'Blood-playground': [
    ['Start', null],
    ['Written', '✓ Write → Review → Publish\n\nReady now    Review'],
    ['Reviewed', '✓ Write → ✓ Review → Publish\n\nReady now    Publish']
  ]
};
for (const [id, states] of Object.entries(examples)) {
  const card = document.getElementById(id);
  const figure = card?.querySelector('figure');
  if (!figure) continue;
  const original = [...figure.childNodes];
  const options = document.createElement('div');
  options.className = 'switches';
  options.setAttribute('role', 'group');
  options.setAttribute('aria-label', card.querySelector('h3').textContent + ' example');
  figure.setAttribute('aria-live', 'polite');
  function show(index) {
    const text = states[index][1];
    if (text === null) figure.replaceChildren(...original);
    else {
      const pre = document.createElement('pre');
      pre.textContent = text;
      figure.replaceChildren(pre);
    }
    [...options.children].forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
  }
  states.forEach(([label], index) => {
    const button = document.createElement('button');
    button.textContent = label;
    button.addEventListener('click', () => show(index));
    options.append(button);
  });
  figure.before(options);
  show(states.findIndex(([, value]) => value === null));
}

const commands = new Map([
  ['help', ['Choose a command below. ↑ and ↓ recall earlier commands.']],
  ['whoami', ['Kassios Lionheart · Software developer and cybersecurity student.', '#story', 'My journey']],
  ['projects', ['Go, Python and a little Blood.', '#featured', 'Browse projects']],
  ['skills', ['Go, Python, Flask, JavaScript, HTML and CSS.', '#skills', 'Toolkit']],
  ['private', ['SEC_LAB, Novelis and clustering results.', 'private.html', 'Open private projects']],
  ['notes', ['Three short engineering stories.', '#notes', 'Read lab notes']],
  ['klodios', ['', '#klodios', 'the map of my world']],
  ['contact', ['kassioslionheart@gmail.com', '#contact', 'Get in touch']],
  ['clear', []]
]);
const log = document.querySelector('#history');
const input = document.querySelector('#command');
const recent = [];
let cursor = 0;
function run(raw) {
  const command = raw.trim().toLowerCase();
  if (!command) return;
  if (recent.length === 25) recent.shift();
  recent.push(command);
  cursor = recent.length;
  input.value = '';
  if (command === 'clear') {
    log.replaceChildren();
    return;
  }
  const [answer, url, label] = commands.get(command) || ['Unknown command. Try help.'];
  const row = document.createElement('p');
  const prompt = document.createElement('b');
  prompt.textContent = '$ ' + command;
  row.append(prompt, answer + ' ');
  if (url) {
    const link = document.createElement('a');
    link.href = url;
    link.textContent = label + ' ↗';
    row.append(link);
  }
  log.append(row);
  if (log.children.length > 25) log.firstChild.remove();
  log.scrollTop = log.scrollHeight;
}
for (const key of commands.keys()) {
  const button = document.createElement('button');
  button.textContent = key;
  button.addEventListener('click', () => run(key));
  document.querySelector('#shortcuts').append(button);
}
input.form.addEventListener('submit', event => {
  event.preventDefault();
  run(input.value);
});
input.addEventListener('keydown', event => {
  if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  cursor = Math.max(0, Math.min(recent.length, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
  input.value = recent[cursor] || '';
});
document.querySelector('#terminal').hidden = false;
document.querySelector('.terminal-link').hidden = false;
run('whoami');

const portrait = document.querySelector('.portrait');
const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false;
function updateMotion() {
  motion.hidden = reduced.matches;
  portrait.classList.toggle('moving', !paused && !reduced.matches);
  motion.textContent = paused ? 'Resume motion' : 'Pause motion';
}
motion.addEventListener('click', () => {
  paused = !paused;
  updateMotion();
});
reduced.addEventListener('change', updateMotion);
updateMotion();
portrait.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || reduced.matches || paused) return;
  const rect = portrait.getBoundingClientRect();
  portrait.style.setProperty('--x', ((event.clientX - rect.left) / rect.width - .5) * 12 + 'px');
  portrait.style.setProperty('--y', ((event.clientY - rect.top) / rect.height - .5) * 10 + 'px');
});
portrait.addEventListener('pointerleave', () => {
  portrait.style.removeProperty('--x');
  portrait.style.removeProperty('--y');
});
