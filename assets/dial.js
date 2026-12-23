// The needle keeps counting turns, so it always takes the short way round.
const dial = document.querySelector('.dial');
const buttons = [...dial.querySelectorAll('button')];
let turn = 0;

for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const other of buttons) other.setAttribute('aria-pressed', other === button);
    const target = (buttons.indexOf(button) * 360) / buttons.length;
    const step = target - turn;
    turn += step - 360 * Math.round(step / 360);
    dial.style.setProperty('--turn', `${turn}deg`);
    dial.style.setProperty('--a', button.dataset.angle);
    document.querySelector('.mode').textContent = button.getAttribute('aria-label');
    document.querySelector('.hint').textContent = button.dataset.hint;
  });
}
