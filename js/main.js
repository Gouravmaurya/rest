document.addEventListener('DOMContentLoaded', () => {
  /* ==============================
     Mobile Navigation Toggle
  ============================== */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const isActive = navLinks.classList.contains('active');
      mobileToggle.innerHTML = isActive ? '&#10005;' : '&#9776;'; // Switch between hamburger and X
    });
  }

  /* ==============================
     Sticky Header on Scroll
  ============================== */
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  /* ==============================
     Scroll Reveal Animation
  ============================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once revealed
      }
    });
  };
  
  const revealOptions = {
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: "0px 0px -50px 0px"
  };
  
  const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  /* ==============================
     Menu Page Category Filtering
  ============================== */
  const categoryBtns = document.querySelectorAll('.category-btn');
  const menuItems = document.querySelectorAll('.menu-list .menu-item');

  if (categoryBtns.length > 0) {
    categoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        // Filter items
        menuItems.forEach(item => {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = 'flex';
            // slight animation reset hack
            item.style.animation = 'none';
            item.offsetHeight; /* trigger reflow */
            item.style.animation = null; 
            item.classList.add('reveal', 'active');
          } else {
            item.style.display = 'none';
            item.classList.remove('reveal', 'active');
          }
        });
      });
    });
  }

  /* ==============================
     Booking Form Date Constraint (Prevent past dates)
  ============================== */
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
});
