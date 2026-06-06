/**
 * Shared UI components rendered via JavaScript to eliminate
 * copy-pasted HTML across pages.
 */

const SharedComponents = (() => {
  /**
   * Renders the site-wide navigation header.
   * @param {Object} options
   * @param {string} options.activePage - Current page identifier: 'home' | 'contact' | 'privacy' | 'terms'
   * @param {boolean} [options.showCta=false] - Whether to show the "Get in Touch" CTA button
   */
  function renderNav({ activePage = '', showCta = false } = {}) {
    const navItems = {
      home:    { links: [
        { href: 'index.html',      label: 'Home',       anchor: false },
        { href: '#About',          label: 'About',      anchor: true  },
        { href: '#Skills',         label: 'Skills',     anchor: true  },
        { href: '#Projects',       label: 'Work',       anchor: true  },
        { href: '#Philosophy',     label: 'Philosophy', anchor: true  },
      ]},
      contact: { links: [
        { href: 'index.html',          label: 'Home'              },
        { href: 'index.html#Projects', label: 'Work'              },
        { href: 'contact.html',        label: 'Contact'           },
        { href: 'privacy.html',        label: 'Privacy Policy'    },
        { href: 'terms.html',          label: 'Terms & Conditions'},
      ]},
      legal:   { links: [
        { href: 'index.html',   label: 'Home'              },
        { href: 'contact.html', label: 'Contact'           },
        { href: 'privacy.html', label: 'Privacy Policy'    },
        { href: 'terms.html',   label: 'Terms & Conditions'},
      ]},
    };

    const preset = navItems[activePage] || navItems.legal;
    const linkClass = activePage === 'home' ? ' class="active"' : '';

    const linksHtml = preset.links
      .map(l => `<li><a href="${l.href}"${linkClass} tabindex="0">${l.label}</a></li>`)
      .join('\n            ');

    const ctaHtml = showCta
      ? `<div class="nav-cta">
            <a href="contact.html" id="contact" tabindex="0"> Get in Touch </a>
          </div>`
      : '';

    return `<header>
        <nav aria-label="Primary Navigation">
          <div class="logo">
            <a href="index.html" aria-label="Homepage" class="a1">
              <h4>TAYYAB</h4>
            </a>
          </div>
          <button class="menu-toggle" aria-label="Toggle Navigation" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul>
            ${linksHtml}
          </ul>
          ${ctaHtml}
        </nav>
      </header>`;
  }

  /**
   * Renders the announcement bar used on the homepage.
   * @param {string[]} taglines
   */
  function renderAnnouncementBar(taglines) {
    const spans = taglines
      .map(t => `<span class="tagline">${t}</span>`)
      .join('\n                      ');

    return `<aside class="aura-announcement-bar" id="announcementBar" role="region" aria-label="Site announcements" data-component="announcements">
            <section>
              <ul>
                <li>
                  <article>
                    <p>
                      ${spans}
                    </p>
                  </article>
                </li>
              </ul>
            </section>
          </aside>`;
  }

  /**
   * Renders the site-wide footer.
   */
  function renderFooter() {
    return `<footer class="portfolio-footer">
        <div class="footer-about">
          <h2>About Aura.js</h2>
          <p>
            Aura.js is a lightweight, dependency-free Javascript library (~12KB)
            for building 2D and 3D interactive experiences together in one
            element at a time. It support gyro/device control, voice commands,
            e-commerce automation, WebGL/WebGPU, parallax triggers, auto-hover
            effects, mood detection, timeline systems. Open-source and MIT
            licensed, Aura.js guarantees 60FPS performance on all devices.
          </p>
          <p>
            <strong>
              <mark>
              Aura.js is under development - we launch this library next year,
              2028. Stay connected with me for more details.
              </mark>
            </strong>
          </p>
        </div>
        <div class="footer-links">
          <h2>Quick Links</h2>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="index.html#About">About</a></li>
            <li><a href="index.html#Skills">Skills</a></li>
            <li><a href="index.html#Projects">Projects</a></li>
            <li><a href="index.html#Philosophy">Philosophy</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="footer-contact">
          <h2>Contact</h2>
          <address>
            Email:
            <a href="mailto:frontendpreciison@gmail.com"> <wbr>frontendpreciison</wbr>@gmail.com
            </a>
            <p>Phone : +92-327-4257818</p>
          </address>
          <div class="social-links">
            <a href="#" target="_blank" rel="noopener">Github</a>
            <a href="#" target="_blank" rel="noopener">LinkedIn</a>
            <a href="#" target="_blank" rel="noopener">X</a>
          </div>
        </div>
        <div class="footer-legal">
          <p>&copy; ${new Date().getFullYear()} Tayyab, All Rights Reserved.</p>
          <p>
            <a href="privacy.html"> Privacy Policy </a>
            |
            <a href="terms.html"> Terms & Conditions </a>
          </p>
        </div>
      </footer>`;
  }

  return { renderNav, renderAnnouncementBar, renderFooter };
})();
