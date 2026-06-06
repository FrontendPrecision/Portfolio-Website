/**
 * Shared utility functions extracted from script.js to eliminate
 * duplicated initialization logic across pages.
 */

const SiteUtils = (() => {

  /** Initialise the announcement-bar tagline rotation. */
  function initAnnouncementBar() {
    const bar = document.querySelector('[data-component="announcements"]');
    if (!bar) return;

    const taglines = bar.querySelectorAll('.tagline');
    if (taglines.length === 0) return;

    let currentIndex = 0;
    let intervalId = null;
    const displayTime = 5000;
    const fadeTime = 1000;

    function showNext() {
      if (taglines.length <= 1) return;
      taglines[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % taglines.length;
      setTimeout(() => {
        taglines[currentIndex].classList.add('active');
      }, fadeTime);
    }

    function startRotation() {
      if (taglines.length <= 1) return;
      if (intervalId) clearInterval(intervalId);
      intervalId = setInterval(showNext, displayTime + fadeTime);
    }

    function stopRotation() {
      clearInterval(intervalId);
    }

    taglines[0].classList.add('active');
    if (taglines.length > 1) {
      startRotation();
      bar.addEventListener('mouseenter', stopRotation);
      bar.addEventListener('mouseleave', startRotation);
    }
  }

  /** Initialise the mobile hamburger menu toggle. */
  function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('header nav ul');
    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /** Initialise the contact-form submit animation. */
  function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      submitBtn.style.cursor = 'wait';
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        submitBtn.textContent = 'Message Sent! ✨';
        submitBtn.style.background = 'var(--secondary-color)';
        submitBtn.style.color = '#fff';
        submitBtn.style.opacity = '1';
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.style.color = '';
          submitBtn.style.cursor = 'pointer';
        }, 4000);
      }, 1500);
    });
  }

  /** Initialise the magnetic hover effect on `.active` links. */
  function initMagneticLinks() {
    document.querySelectorAll('.active').forEach(link => {
      link.addEventListener('mousemove', e => {
        const rect = link.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        link.style.transform = `translate(${dx * 0.05}px, ${dy * 0.05}px) scale(1.05)`;
      });

      link.addEventListener('mouseleave', () => {
        link.style.transform = 'translate(0, 0) scale(1)';
      });
    });
  }

  /** Initialise click feedback on `.interactive-btn` elements. */
  function initInteractiveButtons() {
    document.querySelectorAll('.interactive-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.add('clicked');
        setTimeout(() => btn.classList.remove('clicked'), 200);
      });
    });
  }

  /** Initialise the IntersectionObserver-based fade-in for `<h1>` tags. */
  function initScrollReveal() {
    const targets = document.querySelectorAll('h1');
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    targets.forEach(t => observer.observe(t));
  }

  /** Initialise the rAF-throttled scroll handler. */
  function initScrollThrottle() {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /** Initialise the cosmic particle canvas background. */
  function initCosmicCanvas() {
    const canvas = document.getElementById('cosmicCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    let mouse = { x: null, y: null };
    window.addEventListener('mousemove', e => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    // Stars
    const stars = [];
    for (let i = 0; i < 300; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        opacity: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.01
      });
    }

    // Nebula Clouds
    const nebulae = [];
    for (let i = 0; i < 8; i++) {
      nebulae.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 200 + 100,
        color: `hsl(${Math.random() * 360}, 70%, 50%)`,
        speedX: Math.random() * 0.2 - 0.1,
        speedY: Math.random() * 0.2 - 0.1
      });
    }

    // Shooting Stars
    const shootingStars = [];
    setInterval(() => {
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: 0,
        length: Math.random() * 80 + 20,
        speed: Math.random() * 10 + 10,
        opacity: 1
      });
    }, 3000);

    // Mouse Trail
    const trailParticles = [];

    function animate() {
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach(star => {
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0.2) star.twinkleSpeed *= -1;
        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      nebulae.forEach(nebula => {
        nebula.x += nebula.speedX;
        nebula.y += nebula.speedY;
        if (nebula.x < -nebula.radius) nebula.x = canvas.width + nebula.radius;
        if (nebula.x > canvas.width + nebula.radius) nebula.x = -nebula.radius;
        if (nebula.y < -nebula.radius) nebula.y = canvas.height + nebula.radius;
        if (nebula.y > canvas.height + nebula.radius) nebula.y = -nebula.radius;

        const gradient = ctx.createRadialGradient(nebula.x, nebula.y, 0, nebula.x, nebula.y, nebula.radius);
        gradient.addColorStop(0, nebula.color + '44');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(nebula.x, nebula.y, nebula.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      shootingStars.forEach((star, index) => {
        star.y += star.speed;
        star.opacity -= 0.02;
        ctx.strokeStyle = `rgba(255,255,255,${star.opacity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x - star.length, star.y - star.length);
        ctx.stroke();
        if (star.opacity <= 0) shootingStars.splice(index, 1);
      });

      if (mouse.x && mouse.y) {
        trailParticles.push({
          x: mouse.x,
          y: mouse.y,
          radius: Math.random() * 4 + 2,
          opacity: 1,
          color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`
        });
      }

      trailParticles.forEach((p, i) => {
        p.opacity -= 0.02;
        p.radius += 0.3;
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        if (p.opacity <= 0) trailParticles.splice(i, 1);
      });

      requestAnimationFrame(animate);
    }
    animate();
  }

  /** Initialise the Aura.js external link button. */
  function initExternalLinks() {
    const newTabLink = document.getElementById('newTabLink');
    if (newTabLink) {
      newTabLink.onclick = () => {
        window.open('https://auranative.github.io/Library/index.html', '_blank');
      };
    }
  }

  /**
   * Convenience: initialise all common page features at once.
   * Call after DOMContentLoaded.
   */
  function initAll() {
    initAnnouncementBar();
    initMobileMenu();
    initContactForm();
    initInteractiveButtons();
    initMagneticLinks();
    initScrollReveal();
    initScrollThrottle();
    initCosmicCanvas();
    initExternalLinks();
  }

  return {
    initAnnouncementBar,
    initMobileMenu,
    initContactForm,
    initMagneticLinks,
    initInteractiveButtons,
    initScrollReveal,
    initScrollThrottle,
    initCosmicCanvas,
    initExternalLinks,
    initAll,
  };
})();
