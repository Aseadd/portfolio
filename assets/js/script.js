'use strict';

/**
 * Theme Toggle Logic — Default: dark
 */

const themeToggleBtn = document.getElementById('dark-mode-toggle');

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}


/**
 * Contact Form Validation
 */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function(e) {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    let valid = true;

    if (name.length < 3) {
      alert("Please enter a valid name");
      valid = false;
    }
    
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!re.test(String(email).toLowerCase())) {
      alert("Please enter a valid email");
      valid = false;
    }

    if (message.length <= 10) {
      alert("Please enter a message longer than 10 characters");
      valid = false;
    }

    if (!valid) {
      e.preventDefault();
    } else {
      alert("Your message has been sent successfully!");
      setTimeout(() => {
        form.reset();
      }, 100);
    }
  });
}
