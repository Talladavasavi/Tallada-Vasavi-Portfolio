/* ═══════════════════════════════════════════════════
   Tallada Vasavi — Portfolio JavaScript
   Handles: navigation, scroll effects, reveal
   animations, and contact form validation.
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  /* ────────────────────────────────────────────
     DOM References
  ──────────────────────────────────────────── */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navLinks    = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');
  const sections    = document.querySelectorAll('.section, .hero');
  const reveals     = document.querySelectorAll('.reveal');
  const contactForm = document.getElementById('contactForm');

  // Create mobile overlay backdrop
  const overlay = document.createElement('div');
  overlay.classList.add('nav-overlay');
  document.body.appendChild(overlay);

  /* ────────────────────────────────────────────
     Mobile Menu Toggle
  ──────────────────────────────────────────── */
  function openMenu() {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    navLinks.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  // Close menu when a nav link is clicked
  allNavLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ────────────────────────────────────────────
     Navbar – scroll background & active link
  ──────────────────────────────────────────── */
  function handleScroll() {
    // Add scrolled class
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight active nav link based on scroll position
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    allNavLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run once on load

  /* ────────────────────────────────────────────
     Scroll Reveal Animations
  ──────────────────────────────────────────── */
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15,
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  reveals.forEach(el => revealObserver.observe(el));

  /* ────────────────────────────────────────────
     Contact Form Validation
  ──────────────────────────────────────────── */
  if (contactForm) {
    const nameInput    = document.getElementById('name');
    const emailInput   = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const nameError    = document.getElementById('nameError');
    const emailError   = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');
    const formSuccess  = document.getElementById('formSuccess');

    function showError(input, errorSpan, message) {
      input.classList.add('invalid');
      errorSpan.textContent = message;
    }

    function clearError(input, errorSpan) {
      input.classList.remove('invalid');
      errorSpan.textContent = '';
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Real-time validation on blur
    nameInput.addEventListener('blur', () => {
      if (!nameInput.value.trim()) {
        showError(nameInput, nameError, 'Please enter your name.');
      } else {
        clearError(nameInput, nameError);
      }
    });

    emailInput.addEventListener('blur', () => {
      if (!emailInput.value.trim()) {
        showError(emailInput, emailError, 'Please enter your email.');
      } else if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, emailError, 'Please enter a valid email address.');
      } else {
        clearError(emailInput, emailError);
      }
    });

    subjectInput.addEventListener('blur', () => {
      if (!subjectInput.value.trim()) {
        showError(subjectInput, subjectError, 'Please enter a subject.');
      } else {
        clearError(subjectInput, subjectError);
      }
    });

    messageInput.addEventListener('blur', () => {
      if (!messageInput.value.trim()) {
        showError(messageInput, messageError, 'Please enter a message.');
      } else {
        clearError(messageInput, messageError);
      }
    });

    // Clear error when user starts typing
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
      input.addEventListener('input', () => {
        const errorSpan = document.getElementById(`${input.id}Error`);
        clearError(input, errorSpan);
        formSuccess.textContent = '';
      });
    });

    // Submit handler
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        showError(nameInput, nameError, 'Please enter your name.');
        isValid = false;
      } else {
        clearError(nameInput, nameError);
      }

      // Validate Email
      if (!emailInput.value.trim()) {
        showError(emailInput, emailError, 'Please enter your email.');
        isValid = false;
      } else if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, emailError, 'Please enter a valid email address.');
        isValid = false;
      } else {
        clearError(emailInput, emailError);
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        showError(subjectInput, subjectError, 'Please enter a subject.');
        isValid = false;
      } else {
        clearError(subjectInput, subjectError);
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        showError(messageInput, messageError, 'Please enter a message.');
        isValid = false;
      } else {
        clearError(messageInput, messageError);
      }

      if (isValid) {
        // Show success message (no backend – placeholder)
        formSuccess.textContent = '✓ Thank you! Your message has been sent successfully.';
        contactForm.reset();

        // Clear success message after 5 seconds
        setTimeout(() => {
          formSuccess.textContent = '';
        }, 5000);
      }
    });
  }

  /* ────────────────────────────────────────────
     Smooth scroll for anchor links (fallback)
  ──────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
