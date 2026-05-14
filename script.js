/* ============================================================
   PRELOADER
   ============================================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 2000);
});

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top  = mouseY + 'px';
});

(function animRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .project-card, .stat-card, .skill-category, .social-link, .tech-badge, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
});

/* ============================================================
   SCROLL PROGRESS
   ============================================================ */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / total * 100) + '%';

  // navbar
  document.getElementById('navbar').classList.toggle('scrolled', scrolled > 50);

  // back to top
  document.getElementById('back-top').classList.toggle('visible', scrolled > 400);
});

/* ============================================================
   THEME TOGGLE
   ============================================================ */
const themeBtn = document.getElementById('themeToggle');
let isDark = true;
themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.classList.toggle('light-mode', !isDark);
  themeBtn.textContent = isDark ? '☀️' : '🌙';
});

/* ============================================================
   HAMBURGER / MOBILE MENU
   ============================================================ */
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobileMenu');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mob.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(l => {
  l.addEventListener('click', () => { ham.classList.remove('open'); mob.classList.remove('open'); });
});

/* ============================================================
   TYPING EFFECT
   ============================================================ */
const phrases = [
  'Java Developer',
  'PHP & Web Developer',
  'MCA Student @ CBIT',
  'DSA Enthusiast',
  'Problem Solver'
];
let pIdx = 0, cIdx = 0, deleting = false;
const typed = document.getElementById('typed-text');

function typeLoop() {
  const phrase = phrases[pIdx];
  if (!deleting) {
    typed.textContent = phrase.slice(0, ++cIdx);
    if (cIdx === phrase.length) { deleting = true; setTimeout(typeLoop, 2200); return; }
  } else {
    typed.textContent = phrase.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
  }
  setTimeout(typeLoop, deleting ? 45 : 80);
}
setTimeout(typeLoop, 3200);

/* ============================================================
   PARTICLE CANVAS
   ============================================================ */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.size = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '0,200,255' : '124,58,255';
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${this.color})`;
    ctx.shadowColor = `rgba(${this.color},0.8)`;
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 100) {
        ctx.save();
        ctx.globalAlpha = (1 - dist / 100) * 0.08;
        ctx.strokeStyle = 'rgba(0,200,255,1)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawLines();
  animFrame = requestAnimationFrame(animParticles);
}
animParticles();

/* ============================================================
   INTERSECTION OBSERVER — REVEAL
   ============================================================ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      // animate skill bars
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .section-label, .section-title, .exp-item').forEach(el => observer.observe(el));

/* ============================================================
   3D TILT EFFECT
   ============================================================ */
function addTilt(id) {
  const card = document.getElementById(id);
  if (!card) return;
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `perspective(800px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale(1)';
    card.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
  });
  card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
}
['tiltCard1','tiltCard2','tiltCard3','tiltCard4','tiltCard5'].forEach(addTilt);

/* ============================================================
   PROJECT FILTER
   ============================================================ */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const cats = card.dataset.category || '';
      if (filter === 'all' || cats.includes(filter)) {
        card.classList.remove('hidden');
        card.style.animation = 'fade-up 0.5s var(--ease-smooth) forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ============================================================
   PARALLAX
   ============================================================ */
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  if (Math.abs(s - lastScroll) > 2) {
    document.querySelectorAll('.orb').forEach((orb, i) => {
      orb.style.transform = `translateY(${s * (0.03 + i * 0.01)}px)`;
    });
    lastScroll = s;
  }
}, { passive: true });

/* ============================================================
   MOUSE GLOW — hero only
   ============================================================ */
const hero = document.getElementById('hero');
hero.addEventListener('mousemove', e => {
  const rect = hero.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  hero.style.setProperty('--mx', x + 'px');
  hero.style.setProperty('--my', y + 'px');
});

/* ============================================================
   CONTACT FORM SUBMIT
   ============================================================ */
document.getElementById('submitBtn').addEventListener('click', () => {
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const message = document.getElementById('fmessage').value.trim();
  if (!name || !email || !message) { return; }

  const btn = document.getElementById('submitBtn');
  const txt = document.getElementById('submitText');
  txt.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('formSuccess').style.display = 'block';
    txt.textContent = '✓ Sent!';
    ['fname','femail','fsubject','fmessage'].forEach(id => document.getElementById(id).value = '');
    setTimeout(() => {
      document.getElementById('formSuccess').style.display = 'none';
      txt.textContent = 'Send Message →';
      btn.disabled = false;
    }, 4000);
  }, 1400);
});

/* ============================================================
   RESIZE
   ============================================================ */
window.addEventListener('resize', () => {
  resizeCanvas();
  if (window.innerWidth > 900) {
    mob.classList.remove('open');
    ham.classList.remove('open');
  }
});