const models = [
  { name: 'RAV4 Limited', mpg: 41 },
  { name: 'Tucson Limited', mpg: 36 },
  { name: 'Sportage SX-Prestige', mpg: 35 }
];

const money = value => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0
}).format(value);

const fuelBody = document.querySelector('#fuel');
fuelBody.innerHTML = models.map((model, index) => `
  <tr>
    <th scope="row">${model.name}</th>
    <td><input aria-label="${model.name} miles per gallon" id="mpg-${index}" type="number" min="1" value="${model.mpg}" inputmode="decimal"></td>
    <td id="annual-${index}">—</td>
    <td id="total-${index}">—</td>
    <td><input class="quote-input" aria-label="${model.name} out-the-door quote" id="quote-${index}" type="number" min="0" placeholder="Your quote" inputmode="decimal"></td>
    <td id="combined-${index}">—</td>
  </tr>
`).join('');

function numeric(id) {
  const value = Number(document.getElementById(id).value);
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function calculate() {
  const miles = numeric('miles');
  const gas = numeric('gas');
  const years = numeric('years');
  models.forEach((_, index) => {
    const mpg = numeric(`mpg-${index}`);
    const quoteField = document.getElementById(`quote-${index}`);
    const annual = mpg > 0 ? miles * gas / mpg : null;
    const total = annual === null ? null : annual * years;
    document.getElementById(`annual-${index}`).textContent = annual === null ? '—' : money(annual);
    document.getElementById(`total-${index}`).textContent = total === null ? '—' : money(total);
    document.getElementById(`combined-${index}`).textContent = total === null || quoteField.value.trim() === '' ? '—' : money(total + numeric(`quote-${index}`));
  });
}

document.querySelector('.calc-shell').addEventListener('input', calculate);
calculate();

const checks = [...document.querySelectorAll('#checklist input[type="checkbox"]')];
try {
  const saved = JSON.parse(localStorage.getItem('autoquest-checks') || '[]');
  checks.forEach((check, index) => { check.checked = saved[index] === true; });
} catch (_) { /* Browsers may block storage; checklist remains usable. */ }

function updateProgress() {
  const done = checks.filter(check => check.checked).length;
  document.getElementById('progress').textContent = `${done} / ${checks.length} confirmed`;
  document.getElementById('progress-bar').style.width = `${done / checks.length * 100}%`;
  try { localStorage.setItem('autoquest-checks', JSON.stringify(checks.map(check => check.checked))); } catch (_) { /* Storage is optional. */ }
}
checks.forEach(check => check.addEventListener('change', updateProgress));
updateProgress();

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  mobileNav.hidden = open;
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}));

document.getElementById('print-button').addEventListener('click', () => window.print());

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach(item => item.classList.add('visible'));
}
