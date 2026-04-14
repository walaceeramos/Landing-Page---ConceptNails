
const menuToggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
const navLinks = document.querySelectorAll('.nav a');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    header.classList.remove('menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const form = document.getElementById('bookingForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const servico = document.getElementById('servico').value.trim();
    const dia = document.getElementById('dia').value.trim();
    const horario = document.getElementById('horario').value.trim();

    const mensagem = `Olá! Quero agendar um horário na ConceptNails.%0A%0ANome: ${encodeURIComponent(nome || 'Não informado')}%0AServiço: ${encodeURIComponent(servico || 'Não informado')}%0AMelhor dia: ${encodeURIComponent(dia || 'Não informado')}%0AMelhor horário: ${encodeURIComponent(horario || 'Não informado')}`;
    window.open(`https://wa.me/5564992385744?text=${mensagem}`, '_blank');
  });
}
