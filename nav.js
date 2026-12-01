/* ============================================
   TNR SECURE SERVICES: Shared Navigation & UI
   Reads TNR_CONTACT from leads.js (loaded first).
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  injectNavbar();
  injectFooter();
  injectWhatsApp();

  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.mobile-overlay');

  function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    hamburger.setAttribute('aria-expanded', navLinks.classList.contains('active') ? 'true' : 'false');
  }

  hamburger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) toggleMenu();
    });
  });

  function getPageSlug(pathStr) {
    if (!pathStr) return 'index';
    const clean = pathStr.split('?')[0].split('#')[0];
    const trimmed = clean.replace(/\/+$/, '');
    const segment = trimmed.split('/').pop() || '';
    const slug = segment.replace(/\.html$/i, '').toLowerCase();
    return (slug === '' || slug === 'index') ? 'index' : slug;
  }

  const currentPageSlug = getPageSlug(window.location.pathname);
  navLinks.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('javascript:')) {
      return;
    }
    const linkSlug = getPageSlug(href);
    if (linkSlug === currentPageSlug) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.06
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up, .fade-in, .stagger-children').forEach(el => {
    observer.observe(el);
  });

  // Ensure all cards and key blocks glide in smoothly even when not wrapped in stagger-children
  document.querySelectorAll('.card, .pillar-card, .principle-item, .case-study-card, .advisor-executive-card, .calc-quick-banner, .plan-card, .testimonial-card, .blog-card, .mf-card, .team-card, .value-card, .contact-channel-card, .calc-shell, .calc-container').forEach(card => {
    if (!card.closest('.stagger-children') && !card.classList.contains('fade-up')) {
      card.classList.add('scroll-reveal-card');
      observer.observe(card);
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

function injectNavbar() {
  const c = window.TNR_CONTACT || {};
  const tel = c.tel || '+918309727341';
  const phone = c.phoneDisplay || '+91 83097 27341';
  const nav = document.createElement('div');
  nav.innerHTML = `
    <nav class="navbar" id="main-navbar">
      <div class="nav-container">
        <a href="index.html" class="nav-logo" aria-label="TNR SECURE SERVICES Home">
          <img src="logo.png" alt="TNR SECURE SERVICES" class="nav-logo-img">
          <div class="nav-logo-text">
            <span class="nav-brand-main">TNR SECURE SERVICES</span>
            <span class="nav-brand-sub">INSURANCE &amp; INVESTMENTS</span>
          </div>
        </a>
        <div class="nav-links" id="nav-links">
          <a href="index.html">Home</a>
          <a href="about.html">About</a>
          <a href="insurance.html">Insurance</a>
          <a href="mutual-funds.html">Mutual Funds</a>
          <a href="calculators.html">Calculators</a>
          <a href="testimonials.html">Testimonials</a>
          <a href="blog.html">Blog</a>
          <div class="nav-actions">
            <a href="contact.html" class="nav-cta">Contact Us</a>
          </div>
        </div>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-links">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
    <div class="mobile-overlay" id="mobile-overlay"></div>
  `;
  document.body.prepend(nav);
}

function injectFooter() {
  const c = window.TNR_CONTACT || {};
  const tel = c.tel || '+918309727341';
  const phone = c.phoneDisplay || '+91 83097 27341';
  const email = c.email || 'tnrgupta@gmail.com';
  const wa = c.whatsappUrl || 'https://wa.me/918309727341';
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-logo">
          <img src="logo.png" alt="TNR SECURE SERVICES" class="footer-logo-img">
          <div class="footer-logo-text" style="display: flex; flex-direction: column; line-height: 1.15;">
            <span class="footer-brand-main">TNR SECURE SERVICES</span>
            <span class="footer-brand-sub">INSURANCE &amp; INVESTMENTS</span>
          </div>
        </div>
        <p>Insurance and mutual fund distribution advisory. Consultations by phone, WhatsApp, and video.</p>
        <div class="footer-contact">
          <a href="tel:${tel}" aria-label="Call ${phone}">${phone}</a>
          <a href="mailto:${email}" aria-label="Email ${email}">${email}</a>
          <a href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp chat">WhatsApp</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <a href="insurance.html">Life Insurance</a>
        <a href="insurance.html">Health Insurance</a>
        <a href="mutual-funds.html">Mutual Funds</a>
        <a href="calculators.html">Financial Calculators</a>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <a href="about.html">About Us</a>
        <a href="testimonials.html">Testimonials</a>
        <a href="blog.html">Blog</a>
        <a href="contact.html">Contact</a>
      </div>
      <div class="footer-col">
        <h4>Legal</h4>
        <a href="privacy.html">Privacy Policy</a>
        <a href="terms.html">Terms of Service</a>
        <a href="contact.html">Help</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} TNR SECURE SERVICES. All rights reserved.</p>
      <p>Insurance and mutual fund distribution advisory. Registrations available on request.</p>
    </div>
  `;
  document.body.appendChild(footer);
}

function injectWhatsApp() {
  const c = window.TNR_CONTACT || {};
  const fab = document.createElement('a');
  fab.href = c.whatsappUrl || 'https://wa.me/918309727341';
  fab.target = '_blank';
  fab.rel = 'noopener noreferrer';
  fab.className = 'whatsapp-fab';
  fab.setAttribute('aria-label', 'Chat on WhatsApp');
  fab.innerHTML = `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.9 15.9 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.334 22.608c-.39 1.1-1.932 2.014-3.164 2.28-.844.18-1.946.322-5.656-1.216-4.748-1.966-7.802-6.784-8.036-7.1-.226-.316-1.896-2.526-1.896-4.818s1.2-3.42 1.626-3.888c.39-.43.922-.646 1.43-.646.168 0 .32.008.456.016.426.018.64.042.92.712.352.838 1.212 2.95 1.316 3.166.106.216.212.5.07.788-.134.296-.252.48-.47.738-.216.258-.424.456-.64.734-.2.242-.424.5-.178.928.246.424 1.094 1.806 2.35 2.926 1.616 1.44 2.978 1.888 3.402 2.096.426.208.674.178.92-.106.254-.296 1.082-1.262 1.37-1.696.282-.434.57-.362.958-.216.392.142 2.496 1.178 2.922 1.392.426.216.712.322.818.5.104.178.104 1.03-.286 2.13z"/></svg>`;
  document.body.appendChild(fab);
}
