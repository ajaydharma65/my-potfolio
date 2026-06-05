/* 
  =========================================
  AJAY D - Freelance AI Website Developer
  Client-Side Interactivity & Animations
  =========================================
*/

document.addEventListener('DOMContentLoaded', () => {
  
  // One-time purge of old hardcoded/seed reviews (version flag ensures this runs only once)
  if (localStorage.getItem('ajay_reviews_version') !== 'v2') {
    localStorage.removeItem('ajay_portfolio_reviews');
    localStorage.setItem('ajay_reviews_version', 'v2');
  }

  // Set Current Copyright Year
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 1. Mobile Hamburger Menu Toggle
  const hamburger = document.getElementById('hamburger-menu-btn');
  const nav = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileCta = document.getElementById('mobile-cta-btn');

  const toggleMobileMenu = () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    
    // Toggle between bars and close icon
    const icon = hamburger.querySelector('i');
    if (hamburger.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
      document.body.style.overflow = 'hidden'; // Prevent scroll when open
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
      document.body.style.overflow = 'auto'; // Enable scroll
    }
  };

  if (hamburger && nav) {
    hamburger.addEventListener('click', toggleMobileMenu);

    // Close menu when links are clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('active')) {
          toggleMobileMenu();
        }
      });
    });

    if (mobileCta) {
      mobileCta.addEventListener('click', () => {
        if (nav.classList.contains('active')) {
          toggleMobileMenu();
        }
      });
    }
  }

  // 2. Sticky Header Backdrop Blur
  const header = document.getElementById('main-header');
  const handleScrollHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Trigger initially in case page is refreshed

  // 3. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 4. Skills Progress Bar Filling on Scroll
  const progressBars = document.querySelectorAll('.skill-progress-bar');
  const skillsSection = document.getElementById('skills');

  const fillSkills = () => {
    progressBars.forEach(bar => {
      const percentage = bar.getAttribute('data-percent');
      bar.style.width = percentage;
    });
  };

  if (skillsSection && progressBars.length > 0) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          fillSkills();
          skillsObserver.unobserve(entry.target); // Fill only once
        }
      });
    }, {
      threshold: 0.2
    });
    skillsObserver.observe(skillsSection);
  }

  // 5. Portfolio Filters (Not active - single featured project)

  // 6. Navigation Active Link Tracking (Scroll Spy)
  const sections = document.querySelectorAll('section[id]');
  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.4,
    rootMargin: '-10% 0px -50% 0px'
  });

  sections.forEach(section => scrollSpyObserver.observe(section));

  // 7. Interactive Mock Contact Form Submission
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status-msg');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Reset statuses
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      // Get values
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      // Client-Side Validation
      if (!name || !email || !subject || !message) {
        formStatus.classList.add('error');
        formStatus.textContent = 'Please fill out all fields.';
        return;
      }

      if (!validateEmail(email)) {
        formStatus.classList.add('error');
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      // Successful submit mock
      // Visual feedback: Disable button and show spinner
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';

      setTimeout(() => {
        // Mock API Response Success
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        formStatus.classList.add('success');
        formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${name}! Your message has been sent successfully. Ajay D will contact you shortly.`;

        // Clear Form
        contactForm.reset();
      }, 1800);
    });
  }

  // Email helper validator
  function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  // 9. Client Reviews - Star Selector Interaction
  const starSelector = document.getElementById('star-selector');
  const ratingInput = document.getElementById('review-rating-value');
  const starBtns = starSelector ? starSelector.querySelectorAll('.star-btn') : [];

  starBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = parseInt(btn.getAttribute('data-value'));
      ratingInput.value = val;
      
      // Update active states
      starBtns.forEach(star => {
        const starVal = parseInt(star.getAttribute('data-value'));
        if (starVal <= val) {
          star.classList.add('active', 'selected');
        } else {
          star.classList.remove('active', 'selected');
        }
      });
    });
  });

  // 10. Client Reviews - Feed Render & Storage
  const reviewsContainer = document.getElementById('reviews-list-container');
  const reviewForm = document.getElementById('review-form');
  const reviewStatus = document.getElementById('review-status-msg');

  const getStoredReviews = () => {
    const stored = localStorage.getItem('ajay_portfolio_reviews');
    if (!stored) return [];
    return JSON.parse(stored);
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const renderReviews = () => {
    if (!reviewsContainer) return;
    reviewsContainer.innerHTML = '';
    const reviews = getStoredReviews();

    if (reviews.length === 0) {
      // Show empty state placeholder
      reviewsContainer.innerHTML = `
        <div style="
          text-align: center;
          padding: 60px 20px;
          color: var(--text-dark);
          border: 1px dashed rgba(255,255,255,0.07);
          border-radius: 16px;
        ">
          <i class="fa-regular fa-comment-dots" style="font-size: 2.5rem; margin-bottom: 15px; display: block; color: rgba(99,102,241,0.3);"></i>
          <p style="font-size: 1rem; font-weight: 500;">No reviews yet.</p>
          <p style="font-size: 0.9rem; margin-top: 6px;">Be the first to share your experience!</p>
        </div>
      `;
      return;
    }

    reviews.forEach(review => {
      // Create stars HTML string
      let starsHtml = '';
      for (let i = 1; i <= 5; i++) {
        if (i <= review.rating) {
          starsHtml += '<i class="fa-solid fa-star"></i> ';
        } else {
          starsHtml += '<i class="fa-regular fa-star"></i> ';
        }
      }

      const initials = getInitials(review.name);

      const reviewCard = document.createElement('div');
      reviewCard.className = 'review-item-card';
      reviewCard.innerHTML = `
        <div class="review-item-header">
          <div class="review-item-client">
            <div class="review-client-avatar">${initials}</div>
            <div class="review-client-info">
              <h4>${escapeHTML(review.name)}</h4>
              <p>${escapeHTML(review.role)}</p>
            </div>
          </div>
          <div class="review-item-stars">${starsHtml}</div>
        </div>
        <p class="review-item-text">"${escapeHTML(review.text)}"</p>
      `;

      reviewsContainer.appendChild(reviewCard);
    });
  };

  // HTML escaping helper to prevent XSS
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // Form submission handler
  if (reviewForm && reviewStatus) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      reviewStatus.className = 'form-status';
      reviewStatus.textContent = '';

      const name = document.getElementById('review-client-name').value.trim();
      const role = document.getElementById('review-client-role').value.trim();
      const text = document.getElementById('review-text').value.trim();
      const rating = parseInt(ratingInput.value);

      if (!name || !role || !text) {
        reviewStatus.classList.add('error');
        reviewStatus.textContent = 'Please fill out all fields.';
        return;
      }

      const newReview = { name, role, rating, text };

      // Save to localStorage
      const reviews = getStoredReviews();
      reviews.unshift(newReview); // Add to the top
      localStorage.setItem('ajay_portfolio_reviews', JSON.stringify(reviews));

      // Re-render reviews
      renderReviews();

      // Show success
      reviewStatus.classList.add('success');
      reviewStatus.textContent = 'Thank you! Your review has been added to the feed.';

      // Reset form & stars selector
      reviewForm.reset();
      ratingInput.value = 5;
      starBtns.forEach(star => star.classList.add('active', 'selected'));
    });
  }

  // Initial render
  renderReviews();

  // 8. Custom Smooth Scrolling on Header Logo Click
  const logoLink = document.getElementById('logo-link');
  if (logoLink) {
    logoLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      // Set active home tab manually
      navLinks.forEach(link => link.classList.remove('active'));
      document.getElementById('nav-link-hero').classList.add('active');
    });
  }
});
