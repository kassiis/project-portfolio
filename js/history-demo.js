// Replay the seven synthetic samples from the capacity test, in chronological order.
const slots = document.querySelectorAll('.slots span');
const add = document.querySelector('#add');
let count = 4;

function draw() {
  const kept = [];
  const first = Math.max(1, count - slots.length + 1);
  slots.forEach((slot, i) => {
    const sample = first + i;
    slot.textContent = sample <= count ? sample : '–';
    if (sample <= count) kept.push(sample);
  });
  document.querySelector('#reading').textContent = count
    ? `${count} of 7 added. Retained ${kept.join(', ')}.`
    : 'Empty history. Add the first sample.';
  add.disabled = count === 7;
}
add.addEventListener('click', () => {
  count = Math.min(count + 1, 7);
  draw();
});
document.querySelector('#restart').addEventListener('click', () => {
  count = 0;
  draw();
  add.focus();
});
draw();
document.querySelector('#controls').hidden = false;
