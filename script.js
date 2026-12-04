// ── MENU MOBILE ──
const toggle = document.querySelector('.menu-toggle');
const nav    = document.querySelector('nav');

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  // Anima as 3 barras do botão
  const bars = toggle.querySelectorAll('span');
  if (open) {
    bars[0].style.transform = 'translateY(7.5px) rotate(45deg)';
    bars[1].style.opacity   = '0';
    bars[2].style.transform = 'translateY(-7.5px) rotate(-45deg)';
  } else {
    bars[0].style.transform = '';
    bars[1].style.opacity   = '';
    bars[2].style.transform = '';
  }
});

// Fecha ao clicar num link
nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    const bars = toggle?.querySelectorAll('span');
    if (bars) bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  });
});

// ── FILTROS DA GALERIA ──
document.querySelectorAll('.filtro').forEach(btn => {
  btn.addEventListener('click', () => {
    // ativa botão
    document.querySelectorAll('.filtro').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtro = btn.dataset.filtro;
    document.querySelectorAll('.galeria-item').forEach(item => {
      if (filtro === 'todos' || item.dataset.categoria === filtro) {
        item.classList.remove('oculto');
      } else {
        item.classList.add('oculto');
      }
    });
  });
});

// ── TABS DE PREÇOS ──
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.getElementById(`tab-${target}`)?.classList.add('active');
  });
});

// ── HEADER SHADOW ON SCROLL ──
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 20
    ? '0 4px 24px rgba(61,35,20,0.1)'
    : 'none';
}, { passive: true });

// ── ANIMATE ON SCROLL ──
const els = document.querySelectorAll(
  '.card, .price-card, .care-item, .step, .contato-card, .sobre-wrap, .hero-content'
);

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = entry.target.style.transform
        .replace('translateY(28px)', 'translateY(0)');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

els.forEach(el => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(28px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  io.observe(el);
});
