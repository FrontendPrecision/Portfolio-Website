document.addEventListener('DOMContentLoaded', () => {
  const bar = document.querySelector('[data-component="announcements"]');
  if (bar) {
    const taglines = bar.querySelectorAll('.tagline');
    let currentIndex = 0;
    let intervalId = null;
    const displayTime = 5000;
    const fadeTime = 1000;

    function showNext() {
      if (taglines.length <= 1) return; // Don't rotate if there's only one announcement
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

    if (taglines.length > 0) {
      // Show the first announcement immediately
      taglines[0].classList.add('active');
      
      if (taglines.length > 1) {
        startRotation();
        bar.addEventListener('mouseenter', stopRotation);
        bar.addEventListener('mouseleave', startRotation);
      }
    }
  }

  // Hamburger Menu Logic
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('header nav ul');
  
  if (menuToggle && navLinks) {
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

  // Contact Form Submission Feedback Animation
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.submit-btn');
      if (!submitBtn) {
        console.error('Contact form submit button (.submit-btn) not found');
        return;
      }
      const originalText = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      submitBtn.style.cursor = 'wait';
      submitBtn.style.opacity = '0.7';

      const formData = new FormData(contactForm);

      fetch(contactForm.action, {
        method: contactForm.method || 'POST',
        body: formData,
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Server responded with ' + response.status);
          }
          submitBtn.textContent = 'Message Sent!';
          submitBtn.style.background = 'var(--secondary-color)';
          submitBtn.style.color = '#fff';
          submitBtn.style.opacity = '1';
          contactForm.reset();
        })
        .catch((error) => {
          console.error('Contact form submission failed:', error);
          submitBtn.textContent = 'Failed to send';
          submitBtn.style.background = '#c0392b';
          submitBtn.style.color = '#fff';
          submitBtn.style.opacity = '1';
        })
        .finally(() => {
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.style.color = '';
            submitBtn.style.cursor = 'pointer';
          }, 4000);
        });
    });
  }
});

// // DATA-DEPTH CALCULATION FOR MAGNETIC SCROLL BACKGROUND
// const layers = document.querySelectorAll('[data-depth]');
// window.addEventListener('scroll', () => {
//     const scrollY = window.scrollY;
//     layers.forEach(layer =>{
//         const depth = layer.dataset.depth;
//         layer.style.transform = `translateY(${scrollY * depth}px)`;
//     });
// });
// // SCROLL 
// let lastScrollY = window.scrollY;
// let scrollVelocity = 0;
// let velocity = 0;
// window.addEventListener('scroll', () =>{
//     const currentScrollY = window.scrollY;
//     scrollVelocity = currentScrollY - lastScrollY;
// const delta = currentScrollY - lastScrollY;
// velocity += (delta-velocity) * 0.1;
//     lastScrollY = currentScrollY;
// });
// // VELOCITY LAYER
// const velocityLayers = document.querySelectorAll('[data-velocity]');
// window.addEventListener('scroll', () =>{
//     velocityLayers.forEach(layer => {
//         const factor = layer.dataset.velocity;
//          layer.style.transform = `translateY(${velocity * factor}px)`;
//     });
// });
// BUTTON INTERACTIVITY
document.querySelectorAll('.interactive-btn').forEach(btn =>{
    btn.addEventListener('click', e =>{
        btn.classList.add('clicked');
        setTimeout(() => btn.classList.remove('clicked'),200);
    });
});
const interactiveLinks = document.querySelectorAll('.active');

interactiveLinks.forEach(link => {
  link.addEventListener('mousemove', e => {
    const rect = link.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width/2);
    const dy = e.clientY - (rect.top + rect.height/2);
    link.style.transform = `translate(${dx*0.05}px, ${dy*0.05}px) scale(1.05)`;
  });

  link.addEventListener('mouseleave', () => {
    link.style.transform = `translate(0, 0) scale(1)`;
  });
});
// FADE IN ANIMATION FOR H1
const targets = document.querySelectorAll('h1');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

targets.forEach(t => observer.observe(t));
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      // perform scroll-related updates
      ticking = false;
    });
    ticking = true;
  }
});
// // DEBOUNCE VIA FUNCTION WHEN USER STOPS SCROLLING
// function debounce(func, wait = 50) {
//   let timeout;
//   return function (...args) {
//     clearTimeout(timeout);
//     timeout = setTimeout(() => func.apply(this, args), wait);
//   };
// }

// window.addEventListener('resize', debounce(() => {
//   // recalc positions/layouts
// }, 100));
// // Add to <script>
// document.querySelectorAll('p').forEach(p => {
//   p.addEventListener('mousemove', e => {
//     const rect = p.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;
//     p.style.textShadow = `${x / 50}px ${y / 50}px 10px rgba(0,255,255,0.5)`;
//   });
//   p.addEventListener('mouseleave', () => {
//     p.style.textShadow = 'none';
//   });
// });
// // Trigger on scroll (add to script)
// const observer1 = new IntersectionObserver(entries => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add('neon-flicker');
//     }
//   });
// }, { threshold: 0.5 });

// document.querySelectorAll('h2').forEach(h2 => observer1.observe(h2));
// document.querySelectorAll('.skills li').forEach((li, i) => {
//   setTimeout(() => li.classList.add('revealed'), i * 300);
// });
// PARTICLES BACKGROUND
const canvas = document.getElementById('cosmicCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('Could not get 2D rendering context from cosmicCanvas');
    } else {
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

      // 1. Stars (Twinkling)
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
      // 2. Nebula Clouds (Slow Moving Colored Blobs)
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

      // 3. Shooting Stars (Occasional Streaks)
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

      // 4. Mouse Trail Particles (Interactive)
      const trailParticles = [];

      function animate() {
        ctx.fillStyle = 'rgba(0,0,0,0.05)'; // Trail fade
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        stars.forEach(star => {
          star.opacity += star.twinkleSpeed;
          if (star.opacity > 1 || star.opacity < 0.2) star.twinkleSpeed *= -1;
          ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fill();
        });

        // Nebula Clouds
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

        // Shooting Stars — iterate in reverse to safely remove expired entries
        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const star = shootingStars[i];
          star.y += star.speed;
          star.opacity -= 0.02;
          ctx.strokeStyle = `rgba(255,255,255,${star.opacity})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(star.x, star.y);
          ctx.lineTo(star.x - star.length, star.y - star.length);
          ctx.stroke();
          if (star.opacity <= 0) shootingStars.splice(i, 1);
        }

        // Mouse Trail
        if (mouse.x && mouse.y) {
          trailParticles.push({
            x: mouse.x,
            y: mouse.y,
            radius: Math.random() * 4 + 2,
            opacity: 1,
            color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)` // Cyan-purple range
          });
        }

        for (let i = trailParticles.length - 1; i >= 0; i--) {
          const p = trailParticles[i];
          p.opacity -= 0.02;
          p.radius += 0.3;
          ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0');
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          if (p.opacity <= 0) trailParticles.splice(i, 1);
        }

        requestAnimationFrame(animate);
      }
      animate();
    }
}
// LINKING BUTTON VIA JAVASCRIPT
const newTabLink = document.getElementById('newTabLink');
if (newTabLink) {
  newTabLink.onclick = () => {
    const opened = window.open("https://auranative.github.io/Library/index.html", "_blank");
    if (!opened) {
      console.warn('Popup blocked — navigating in current tab instead');
      window.location.href = "https://auranative.github.io/Library/index.html";
    }
  };
}
