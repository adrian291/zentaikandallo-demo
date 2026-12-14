// Mobil menü
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  })
);

// Évszám a láblécben
document.getElementById('year').textContent = new Date().getFullYear();

// "Most nyitva / zárva" jelzés (H–P 10–13, 15–18; Szo 9–13)
const hours = {
  1: [[10, 13], [15, 18]], 2: [[10, 13], [15, 18]], 3: [[10, 13], [15, 18]],
  4: [[10, 13], [15, 18]], 5: [[10, 13], [15, 18]], 6: [[9, 13]], 0: []
};
const now = new Date();
const h = now.getHours() + now.getMinutes() / 60;
const isOpen = hours[now.getDay()].some(([from, to]) => h >= from && h < to);
const status = document.getElementById('open-status');
status.textContent = isOpen ? '● Most nyitva' : '● Jelenleg zárva';
status.classList.add(isOpen ? 'open' : 'closed');

// Üzenetküldő űrlap – DEMO: nem küld valódi e-mailt, csak visszajelzést mutat
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.reset();
  formStatus.textContent = 'Köszönjük! Üzenetét megkaptuk.';
  formStatus.className = 'form-status ok';
});
