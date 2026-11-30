/**
* Template Name: MyResume
* Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }

  if (headerToggleBtn) {
    headerToggleBtn.addEventListener('click', headerToggle);
  }


  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });
  });


  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });


  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');

  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }


  /**
   * Scroll top button
   */
  const scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100
        ? scrollTop.classList.add('active')
        : scrollTop.classList.remove('active');
    }
  }

  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);


  /**
   * Animation on scroll
   */
  function aosInit() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        mirror: false
      });
    }
  }

  window.addEventListener('load', aosInit);


  /**
   * Typed.js
   */
  const selectTyped = document.querySelector('.typed');

  if (selectTyped && typeof Typed !== 'undefined') {
    let typed_strings = selectTyped.getAttribute('data-typed-items');

    if (typed_strings) {
      typed_strings = typed_strings.split(',');

      new Typed('.typed', {
        strings: typed_strings,
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
      });
    }
  }


  /**
   * Pure Counter
   */
  if (typeof PureCounter !== 'undefined') {
    new PureCounter();
  }


  /**
   * Animate skills
   */
  const skillsAnimation = document.querySelectorAll('.skills-animation');

  if (typeof Waypoint !== 'undefined') {
    skillsAnimation.forEach((item) => {
      new Waypoint({
        element: item,
        offset: '80%',
        handler: function(direction) {
          const progress = item.querySelectorAll('.progress .progress-bar');

          progress.forEach(el => {
            el.style.width = el.getAttribute('aria-valuenow') + '%';
          });
        }
      });
    });
  }


  /**
   * GLightbox
   */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }


  /**
   * Isotope layout and filters
   */
  if (typeof Isotope !== 'undefined' && typeof imagesLoaded !== 'undefined') {

    document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {

      const container = isotopeItem.querySelector('.isotope-container');

      if (!container) return;

      let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
      let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
      let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

      let initIsotope;

      imagesLoaded(container, function() {

        initIsotope = new Isotope(container, {
          itemSelector: '.isotope-item',
          layoutMode: layout,
          filter: filter,
          sortBy: sort
        });

      });

      isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {

        filters.addEventListener('click', function() {

          const activeFilter = isotopeItem.querySelector('.isotope-filters .filter-active');

          if (activeFilter) {
            activeFilter.classList.remove('filter-active');
          }

          this.classList.add('filter-active');

          if (initIsotope) {
            initIsotope.arrange({
              filter: this.getAttribute('data-filter')
            });
          }

          if (typeof aosInit === 'function') {
            aosInit();
          }

        }, false);

      });

    });

  }


  /**
   * Swiper sliders
   */
  function initSwiper() {

    if (typeof Swiper === 'undefined') return;

    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {

      const configElement = swiperElement.querySelector(".swiper-config");

      if (!configElement) return;

      let config = JSON.parse(configElement.innerHTML.trim());

      if (swiperElement.classList.contains("swiper-tab")) {

        if (typeof initSwiperWithCustomPagination === 'function') {
          initSwiperWithCustomPagination(swiperElement, config);
        }

      } else {
        new Swiper(swiperElement, config);
      }

    });

  }

  window.addEventListener("load", initSwiper);


  /**
   * Correct scrolling position for hash links
   */
  window.addEventListener('load', function() {

    if (window.location.hash) {

      const section = document.querySelector(window.location.hash);

      if (section) {

        setTimeout(() => {

          const scrollMarginTop = getComputedStyle(section).scrollMarginTop;

          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop || 0),
            behavior: 'smooth'
          });

        }, 100);

      }

    }

  });


  /**
   * Navmenu Scrollspy
   */
  const navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {

    navmenulinks.forEach(navmenulink => {

      if (!navmenulink.hash) return;

      const section = document.querySelector(navmenulink.hash);

      if (!section) return;

      const position = window.scrollY + 200;

      if (position >= section.offsetTop &&
          position <= (section.offsetTop + section.offsetHeight)) {

        document.querySelectorAll('.navmenu a.active').forEach(link => {
          link.classList.remove('active');
        });

        navmenulink.classList.add('active');

      } else {
        navmenulink.classList.remove('active');
      }

    });

  }

  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);


  // ==================================================
  // LAB 11 - CONTACT FORM
  // ==================================================

  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const clearBtn = document.getElementById('clearBtn');
  const formOutput = document.getElementById('formOutput');
  const averageOutput = document.getElementById('averageOutput');


  if (contactForm && submitBtn && clearBtn) {

    const inputs = contactForm.querySelectorAll('input');


    /**
     * Check if all inputs are valid
     * Enable Submit only when form is valid
     */
    function checkForm() {

      let formIsValid = true;

      inputs.forEach(input => {

        if (!input.checkValidity()) {
          formIsValid = false;
        }

      });

      submitBtn.disabled = !formIsValid;

    }


    /**
     * Input validation and error messages
     */
    inputs.forEach(input => {

      input.addEventListener('input', function() {

        const errorMessage = input.parentElement.querySelector('.error-message');

        if (errorMessage) {

          if (!input.checkValidity()) {

            if (input.value.trim() === '') {
              errorMessage.textContent = 'This field is required.';
            }

            else if (input.type === 'email') {
              errorMessage.textContent = 'Please enter a valid email address.';
            }

            else if (input.type === 'number') {
              errorMessage.textContent = 'Please enter a rating from 1 to 10.';
            }

            else if (input.type === 'tel') {
              errorMessage.textContent = 'Please enter a valid phone number.';
            }

            else {
              errorMessage.textContent = 'Please enter valid information.';
            }

          } else {
            errorMessage.textContent = '';
          }

        }

        checkForm();

      });

    });


    /**
     * Submit form
     */
    contactForm.addEventListener('submit', function(event) {

      event.preventDefault();

      if (!contactForm.checkValidity()) {
        checkForm();
        return;
      }


      // Get form information
      const firstName = document.getElementById('firstName').value;
      const lastName = document.getElementById('lastName').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      const address = document.getElementById('address').value;

      const rating1 = Number(document.getElementById('rating1').value);
      const rating2 = Number(document.getElementById('rating2').value);
      const rating3 = Number(document.getElementById('rating3').value);


      // Calculate average rating
      const average = (rating1 + rating2 + rating3) / 3;


      // Display submitted information
      if (formOutput) {

        formOutput.innerHTML = `
          <div class="submitted-info">
            <h3>Submitted Information</h3>

            <p><strong>First Name:</strong> ${firstName}</p>
            <p><strong>Last Name:</strong> ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Address:</strong> ${address}</p>

            <p><strong>Website Rating:</strong> ${rating1}/10</p>
            <p><strong>Navigation Rating:</strong> ${rating2}/10</p>
            <p><strong>Design Rating:</strong> ${rating3}/10</p>
          </div>
        `;

      }


      // Display average rating
      if (averageOutput) {

        averageOutput.innerHTML = `
          <div class="average-rating">
            <h3>Average Rating</h3>
            <p>Your average rating is:
              <strong>${average.toFixed(2)}/10</strong>
            </p>
          </div>
        `;

      }

    });


    /**
     * Clear form
     */
    clearBtn.addEventListener('click', function() {

      // Reset input fields
      contactForm.reset();


      // Remove error messages
      document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
      });


      // Remove submitted information
      if (formOutput) {
        formOutput.innerHTML = '';
      }


      // Remove average rating
      if (averageOutput) {
        averageOutput.innerHTML = '';
      }


      // Disable Submit button
      submitBtn.disabled = true;

    });


    // Submit disabled when page loads
    submitBtn.disabled = true;

  }

})();
