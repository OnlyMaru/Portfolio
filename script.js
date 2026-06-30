/* ═══════════════════════════════════════════════════════════
   script.js — Marouane Bougrich Portfolio
   Vanilla JS — zero dependencies
═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Scroll progress bar ──────────────────────────────── */
  const progressFill = document.querySelector('.scroll-progress-fill');
  function updateProgress() {
    if (!progressFill) return;
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressFill.style.width = Math.min(scrolled, 100) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  /* ── Hamburger / mobile overlay ───────────────────────── */
  const hamburger    = document.getElementById('hamburger');
  const overlay      = document.getElementById('mobile-overlay');
  const overlayClose = document.getElementById('overlay-close');
  const overlayLinks = document.querySelectorAll('.overlay-link');

  function openOverlay()  { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeOverlay() { overlay.classList.remove('open'); document.body.style.overflow = ''; }

  if (hamburger)    hamburger.addEventListener('click', openOverlay);
  if (overlayClose) overlayClose.addEventListener('click', closeOverlay);
  overlayLinks.forEach(link => link.addEventListener('click', closeOverlay));

  /* ── Typewriter — hero title ──────────────────────────── */
  const typeTarget = document.getElementById('typewriter-text');
  const typeCursor = document.getElementById('typewriter-cursor');
  const nameLines  = ['Marouane\nBougrich'];   // single string, rendered with CSS

  if (typeTarget && typeCursor) {
    const fullText  = 'Marouane\nBougrich';

    if (prefersReduced) {
      typeTarget.innerHTML = 'Marouane<br>Bougrich';
      typeCursor.style.display = 'none';
    } else {
      let i = 0;
      typeTarget.innerHTML = '';

      function type() {
        if (i < fullText.length) {
          const ch = fullText.charAt(i);
          typeTarget.innerHTML += ch === '\n' ? '<br>' : ch;
          i++;
          setTimeout(type, 80);
        } else {
          setTimeout(() => { typeCursor.style.display = 'none'; }, 1000);
        }
      }
      setTimeout(type, 600);
    }
  }

  /* ── Intersection Observer — reveal sections ──────────── */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* Fallback: forza visibilità dopo 3s nel caso l'observer fallisca */
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('visible');
    });
  }, 3000);

  /* ── Intersection Observer — stack cards stagger ─────── */
  const stackCards = document.querySelectorAll('.stack-card');
  const stackObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        stackObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  stackCards.forEach(card => stackObserver.observe(card));

  /* ── Count-up animation ───────────────────────────────── */
  let countUpDone = false;
  const statNums  = document.querySelectorAll('.stat-number');

  function runCountUp() {
    if (countUpDone) return;
    countUpDone = true;
    const duration = 1200;

    statNums.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';

      if (prefersReduced || isNaN(target)) {
        el.textContent = target + suffix;
        return;
      }

      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(ease * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(tick);
    });
  }

  const aboutSection = document.getElementById('about');
  if (aboutSection) {
    const countObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        runCountUp();
        countObserver.disconnect();
      }
    }, { threshold: 0.3 });
    countObserver.observe(aboutSection);
    // Fallback
    setTimeout(() => { if (!countUpDone) runCountUp(); }, 2500);
  }

  /* ── Experience tabs (with fade/slide transition) ───── */
  const tabs   = document.querySelectorAll('.exp-tab');
  const panels = document.querySelectorAll('.exp-panel');

  function switchTab(newPanel, clickedTab) {
    const currentPanel = document.querySelector('.exp-panel.active');
    if (currentPanel === newPanel) return;

    // Update tab active states
    tabs.forEach(t => t.classList.remove('active'));
    clickedTab.classList.add('active');

    if (!currentPanel) {
      newPanel.classList.add('active');
      return;
    }

    // Fade out current
    currentPanel.classList.add('fade-out');
    setTimeout(() => {
      currentPanel.classList.remove('active', 'fade-out');
      // Fade in new
      newPanel.classList.add('active', 'fade-out');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          newPanel.classList.remove('fade-out');
          newPanel.classList.add('fade-in');
          setTimeout(() => newPanel.classList.remove('fade-in'), 300);
        });
      });
    }, 300);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target  = tab.getAttribute('data-tab');
      const panel   = document.getElementById('tab-' + target);
      if (panel) switchTab(panel, tab);
    });
  });

  /* ── Terminal ─────────────────────────────────────────── */
  const termInput  = document.getElementById('terminal-input');
  const termOutput = document.getElementById('terminal-output');

  const cmds = {
    'help':     'Comandi: skills · projects · contact · clear',
    'skills':   'TIA Portal V16 · Structured Text (ST) · SINAMICS G115D · PROFINET · CODESYS · Optix Studio HMI',
    'projects': '→ TRF Belt Control (FB18, ST, TIA Portal)\n→ Commissioning Tunnel Packaging Cambridge\n→ Migrazione HMI verso Optix Studio',
    'contact':  '📧 marouanebougrich@gmail.com\n📞 +39 345 057 8305\n📍 Bologna, Italia'
  };

  if (termInput && termOutput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const raw = termInput.value.trim();
      const cmd = raw.toLowerCase();
      if (!cmd) return;

      const line = document.createElement('div');
      line.className = 't-line';
      line.innerHTML = `<span class="t-prompt">visitor@portfolio:~$</span><span class="t-cmd"> ${raw}</span>`;
      termOutput.appendChild(line);

      if (cmd === 'clear') {
        termOutput.innerHTML = '';
      } else {
        const res = document.createElement('div');
        res.className = 't-response highlight';
        res.style.whiteSpace = 'pre-line';
        res.textContent = cmds[cmd] || `Comando non riconosciuto: "${raw}". Digita "help".`;
        termOutput.appendChild(res);
      }

      termOutput.scrollTop = termOutput.scrollHeight;
      termInput.value = '';
      termInput.focus();
    });
  }

  /* ── 3D tilt — tech cards ─────────────────────────────── */
  if (!prefersReduced && window.matchMedia('(hover: hover)').matches) {
    stackCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'background 0.2s ease';
      });
      card.addEventListener('mousemove', (e) => {
        const r    = card.getBoundingClientRect();
        const x    = e.clientX - r.left;
        const y    = e.clientY - r.top;
        const rotX = ((y - r.height / 2) / r.height) * 8;
        const rotY = ((r.width / 2 - x) / r.width) * 8;
        card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.4s ease, background 0.2s ease';
        card.style.transform  = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)';
      });
    });
  }

  /* ── Navbar scroll state ──────────────────────────────── */
  const navbar = document.getElementById('navbar');
  function updateNavbar() {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

})();

/* ═══════════════════════════════════════════════════════
   1. CURSORE PERSONALIZZATO
═══════════════════════════════════════════════════════ */
if (window.matchMedia('(hover: hover)').matches) {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');

  if (dot && ring) {
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .tech-card, .edu-card, .exp-tab')
      .forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
      });
  }
}

/* ═══════════════════════════════════════════════════════
   2. 3D TILT SU FOTO HERO
═══════════════════════════════════════════════════════ */
(function() {
  const photoContainer = document.querySelector('.hero-photo-container');
  if (photoContainer && window.matchMedia('(hover: hover)').matches) {
    photoContainer.addEventListener('mousemove', (e) => {
      const rect    = photoContainer.getBoundingClientRect();
      const x       = e.clientX - rect.left;
      const y       = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * -6;
      const rotateY = ((x - rect.width  / 2) / rect.width)  *  6;
      photoContainer.style.transition = 'none';
      photoContainer.style.transform  =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    photoContainer.addEventListener('mouseleave', () => {
      photoContainer.style.transition = 'transform 0.5s ease';
      photoContainer.style.transform  =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }
})();

/* ═══════════════════════════════════════════════════════
   3. GLOW BORDER — mousemove su card
═══════════════════════════════════════════════════════ */
document.querySelectorAll('.stack-card, .edu-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const mx   = ((e.clientX - rect.left) / rect.width)  * 100;
    const my   = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.setProperty('--mx', mx + '%');
    card.style.setProperty('--my', my + '%');
  });
});

/* ═══════════════════════════════════════════════════════
   6. COPIA AL CLICK — email e telefono
═══════════════════════════════════════════════════════ */
document.querySelectorAll('.copyable').forEach(el => {
  const tooltip = document.createElement('span');
  tooltip.className   = 'copy-tooltip';
  tooltip.textContent = 'Copiato!';
  el.appendChild(tooltip);

  el.addEventListener('click', async () => {
    const text = el.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(text);
      tooltip.classList.add('show');
      setTimeout(() => tooltip.classList.remove('show'), 1500);
    } catch (err) {
      console.error('Clipboard write failed:', err);
    }
  });
});

/* ═══════════════════════════════════════════════════════
   PROJECT VIDEO — mostra video se esiste, placeholder se no
═══════════════════════════════════════════════════════ */
(function () {
  const video       = document.getElementById('proj-video');
  const placeholder = document.getElementById('proj-placeholder');
  if (!video || !placeholder) return;

  video.addEventListener('loadeddata', () => {
    placeholder.style.display = 'none';
    video.style.display = 'block';
  });

  video.addEventListener('error', () => {
    placeholder.style.display = 'block';
    video.style.display = 'none';
  });

  // Trigger error check if src doesn't exist
  if (video.readyState === 0) {
    // browser will fire error event on its own
  }
})();

/* ═══════════════════════════════════════════════════════
   CERTIFICATIONS LIGHTBOX
═══════════════════════════════════════════════════════ */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.cert-image-wrap img').forEach(img => {
  img.style.cursor = 'pointer';
  img.parentElement.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.style.display = 'none';
  document.body.style.overflow = '';
}

if (lightbox) {
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}
