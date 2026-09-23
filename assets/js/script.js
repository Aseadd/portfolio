'use strict';

/**
 * Theme Toggle Logic — Default: dark
 * Handles both the desktop toggle (#dark-mode-toggle) and
 * the mobile standalone toggle (#dark-mode-toggle-mobile)
 */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

function initThemeToggle(btnId) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

initThemeToggle('dark-mode-toggle');
initThemeToggle('dark-mode-toggle-mobile');

/**
 * Hamburger Menu Toggle
 */
const navToggleBtn = document.getElementById('nav-toggle-btn');
const navbar = document.querySelector('.navbar');

if (navToggleBtn && navbar) {
  navToggleBtn.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('is-open');
    navToggleBtn.classList.toggle('is-open', isOpen);
    // Prevent body scroll when overlay is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close nav when any link is clicked
  navbar.querySelectorAll('.navbar-link').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('is-open');
      navToggleBtn.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });
}

/**
 * Active nav link highlight
 * Each page's <script> tag carries data-active-page="pageName"
 */
(function () {
  const scriptTag = document.querySelector('script[data-active-page]');
  if (!scriptTag) return;
  const activePage = scriptTag.getAttribute('data-active-page');
  const navLinks = document.querySelectorAll('.navbar-link[data-page]');
  navLinks.forEach(link => {
    if (link.getAttribute('data-page') === activePage) {
      link.classList.add('is-active');
    }
  });
})();

/**
 * Contact Form Validation
 */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    let valid = true;

    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (name.trim().length < 3) {
      alert('Please enter a valid name');
      valid = false;
    } else if (!re.test(String(email).toLowerCase())) {
      alert('Please enter a valid email');
      valid = false;
    } else if (message.trim().length <= 10) {
      alert('Please enter a message longer than 10 characters');
      valid = false;
    }

    if (!valid) {
      e.preventDefault();
    } else {
      alert('Your message has been sent successfully!');
      setTimeout(() => form.reset(), 100);
    }
  });
}
