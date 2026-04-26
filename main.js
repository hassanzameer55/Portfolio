// ===== THEME TOGGLE =====
const themeBtn = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Apply theme based on: 1. Saved preference, 2. System preference, 3. Default (light)
if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
  document.documentElement.setAttribute('data-theme', 'dark');
} else {
  document.documentElement.removeAttribute('data-theme');
}

themeBtn.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  if (newTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  localStorage.setItem('theme', newTheme);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('shadow', window.scrollY > 20);
  // Scroll-to-top button
  document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
  
  highlightNav();
});

// ===== SKILL HIGHLIGHTING =====
const skillChips = document.querySelectorAll('.sb-item span, .comp-tags span');
const projectCards = document.querySelectorAll('.proj-card');

skillChips.forEach(chip => {
  chip.addEventListener('mouseenter', () => {
    const skill = chip.textContent.trim().toLowerCase();
    projectCards.forEach(card => {
      const tags = Array.from(card.querySelectorAll('.pc-tags span')).map(t => t.textContent.trim().toLowerCase());
      if (tags.some(t => t.includes(skill) || skill.includes(t))) {
        card.classList.add('highlight');
      } else {
        card.style.opacity = '0.4';
      }
    });
  });

  chip.addEventListener('mouseleave', () => {
    projectCards.forEach(card => {
      card.classList.remove('highlight');
      card.style.opacity = '1';
    });
  });
});


// ===== MOBILE MENU =====
const ham = document.getElementById('ham');
const mobileNav = document.getElementById('mobileNav');
ham.addEventListener('click', () => mobileNav.classList.toggle('open'));
document.querySelectorAll('.mn-link').forEach(l => l.addEventListener('click', () => mobileNav.classList.remove('open')));

// ===== SCROLL TO TOP =====
document.getElementById('scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-a');
function highlightNav() {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) cur = s.id; });
  navAs.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${cur}`);
  });
}

// ===== PROJECT FILTER =====
document.querySelectorAll('.fb').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.fb').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.f;
    document.querySelectorAll('.proj-card').forEach(card => {
      if (f === 'all' || card.dataset.c === f) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.sec-title,.sec-sub,.proj-card,.sc-card,.ss-item,.exp-card,.cc,.hero-badges,.hero-h1,.hero-role,.hero-sub,.hero-desc,.social-row,.keyword-chips,.btn-cta,.filter-row,.comp-title,.comp-tags,.skills-stats,.stat-card'
);
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 5) * 0.07}s`;
});
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// ===== SKILL BAR ANIMATION =====
// ===== SKILL BAR ANIMATION =====
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sb-fill').forEach(bar => {
        bar.style.width = bar.dataset.w;
      });
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.sc-card').forEach(card => barObserver.observe(card));

// ===== NUMBER COUNTER ANIMATION =====
const numObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target.querySelector('.ss-num') || entry.target.querySelector('.stat-num');
      if (!numEl) return;
      
      const target = parseInt(numEl.textContent);
      const suffix = numEl.textContent.replace(/[0-9]/g, '');
      const duration = 2000; // 2 seconds
      let startTime = null;

      function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const currentNum = Math.floor(progress * target);
        numEl.textContent = currentNum + suffix;
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          numEl.textContent = target + suffix;
        }
      }
      
      requestAnimationFrame(animate);
      numObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.ss-item, .stat-card').forEach(item => numObserver.observe(item));

// ===== EMAILJS INTEGRATION =====
(function() {
    // Integrated with Hassan's actual EmailJS Public Key
    emailjs.init("MmV1Qk_EBiEKCkoXd");
})();

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
      event.preventDefault();
      const btn = document.getElementById('form-submit');
      const status = document.getElementById('form-status');
      
      btn.disabled = true;
      btn.querySelector('span').textContent = 'Sending...';

      // Using Hassan's Service ID and Template ID
      emailjs.sendForm('service_1950bpn', 'template_19wva95', this)
          .then(function() {
              status.innerHTML = '<span class="status-success">✓ Message sent!</span>';
              btn.querySelector('span').textContent = 'Message Sent';
              contactForm.reset();
              setTimeout(() => {
                status.innerHTML = '';
                btn.disabled = false;
                btn.querySelector('span').textContent = 'Send Message';
              }, 5000);
          }, function(error) {
              status.innerHTML = '<span class="status-error">✕ Failed to send. Please try again.</span>';
              btn.disabled = false;
              btn.querySelector('span').textContent = 'Try Again';
              console.error('EmailJS Error:', error);
          });
  });
}





