/* ═══════════════════════════════════════════════════
   VARSHINI PORTFOLIO — SHARED SCRIPT
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ─────────────────────────
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ── Mobile hamburger ─────────────────────────────
  const ham = document.getElementById('ham');
  const mobileMenu = document.getElementById('mobile-menu');
  ham?.addEventListener('click', () => {
    ham.classList.toggle('open');
    mobileMenu?.classList.toggle('open');
  });
  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      ham?.classList.remove('open');
      mobileMenu?.classList.remove('open');
    });
  });

  // ── Active nav link ──────────────────────────────
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__links a, .navbar__mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Fade-up on scroll ────────────────────────────
  const fadeEls = document.querySelectorAll('.fade-up');
  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        fadeObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  fadeEls.forEach(el => fadeObs.observe(el));

  // ── Skill bar animate on view ────────────────────
  const barContainers = document.querySelectorAll('.skill-bar-wrap');
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar-fill').forEach(bar => bar.classList.add('animate'));
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  barContainers.forEach(el => barObs.observe(el));

  // ── Typewriter (index only) ───────────────────────
  const tw = document.getElementById('typewriter');
  if (tw) {
    const phrases = [
      'Full Stack Developer',
      'UI/UX Designer',
      'App Developer',
      'ML Enthusiast',
      'Problem Solver',
    ];
    let pi = 0, ci = 0, del = false;
    function type() {
      const p = phrases[pi];
      if (!del) {
        tw.textContent = p.slice(0, ++ci);
        if (ci === p.length) { del = true; setTimeout(type, 2000); return; }
      } else {
        tw.textContent = p.slice(0, --ci);
        if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; }
      }
      setTimeout(type, del ? 55 : 85);
    }
    type();
  }

  // ── Project filter ───────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-cat]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      projectCards.forEach(card => {
        const show = f === 'all' || card.dataset.cat === f;
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (show) {
          card.style.display = '';
          requestAnimationFrame(() => { card.style.opacity = '1'; card.style.transform = ''; });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 280);
        }
      });
    });
  });

  // ── Contact form submit ──────────────────────────
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const msg = document.getElementById('form-success');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = 'linear-gradient(135deg,#16a34a,#15803d)';
        if (msg) msg.style.display = 'block';
        form.reset();
        setTimeout(() => {
          btn.textContent = 'Send Message →';
          btn.style.background = '';
          btn.disabled = false;
          if (msg) msg.style.display = 'none';
        }, 4000);
      }, 1200);
    });
  }

  // ── Smooth scroll for anchor links ───────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  // ── Counter animation ────────────────────────────
  const counters = document.querySelectorAll('.counter');
  const cntObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.target);
        let count = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
          count = Math.min(count + step, target);
          e.target.textContent = count + (e.target.dataset.suffix || '');
          if (count >= target) clearInterval(interval);
        }, 40);
        cntObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => cntObs.observe(el));

});
