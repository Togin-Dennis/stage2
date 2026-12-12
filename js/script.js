/**
 * NEXUS TECH SOCIETY - JAVASCRIPT CONTROLLER
 * Stage 2: Interactive Enhancements & Dynamic UI Functionality
 * File: js/script.js
 *
 * Modules included:
 * 1. Dark / Light Theme Toggle with LocalStorage Persistence
 * 2. Mobile Navigation Hamburger Menu
 * 3. Sticky Header Scroll Effect & Floating Back-to-Top Button
 * 4. Scroll Reveal Animations (IntersectionObserver)
 * 5. Interactive Image Slider / Carousel (Home Page)
 * 6. Gallery Category Filtering & Lightbox Modal
 * 7. Events Search, Category Filtering, Sorting & Details Modal
 * 8. Contact Form Validation, Character Counter & Membership Tier Selection
 * 9. Footer Newsletter Feedback
 */

// Apply saved theme immediately to minimize theme flash on page navigation
(() => {
  try {
    const savedTheme = localStorage.getItem('nexus-theme');
    if (savedTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {
    // Ignore storage access errors in restricted environments
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     1. DARK / LIGHT THEME TOGGLE
     ========================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const syncThemeButton = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    };

    syncThemeButton();

    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const nextTheme = isDark ? 'light' : 'dark';
      if (nextTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('nexus-theme', nextTheme);
      } catch (e) {
        // Ignore storage write errors
      }
      syncThemeButton();
    });
  }

  /* ==========================================================================
     2. MOBILE NAVIGATION HAMBURGER MENU
     ========================================================================== */
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu-wrapper');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    const openMobileMenu = () => {
      navToggle.classList.add('open');
      navMenu.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closeMobileMenu = () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navMenu.classList.contains('open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          closeMobileMenu();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  /* ==========================================================================
     3. STICKY HEADER SCROLL EFFECT & BACK-TO-TOP BUTTON
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const backToTopBtn = document.getElementById('backToTop');

  if (header || backToTopBtn) {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (header) {
        header.classList.toggle('scrolled', scrollY > 20);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollY > 400);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ==========================================================================
     4. SCROLL REVEAL ANIMATIONS
     ========================================================================== */
  const revealTargets = document.querySelectorAll(
    '.feature-card, .event-card, .gallery-card, .mv-card, .value-card, .unique-card, .team-card, .membership-tier-card, .contact-info-card, .cta-banner'
  );

  if (revealTargets.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* ==========================================================================
     5. INTERACTIVE IMAGE SLIDER / CAROUSEL (HOME PAGE)
     ========================================================================== */
  const carousel = document.getElementById('communityCarousel');
  if (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prevSlideBtn = carousel.querySelector('.carousel-prev');
    const nextSlideBtn = carousel.querySelector('.carousel-next');
    const dotsContainer = carousel.querySelector('.carousel-dots');
    const counterEl = carousel.querySelector('.carousel-counter');
    const autoplayBtn = carousel.querySelector('.carousel-autoplay-btn');

    let slideIndex = 0;
    let isAutoplaying = !prefersReducedMotion;
    let autoplayTimer = null;
    let touchStartX = 0;

    // Build pagination dots dynamically
    const dots = slides.map((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = idx === 0 ? 'carousel-dot active' : 'carousel-dot';
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      if (dotsContainer) dotsContainer.appendChild(dot);
      return dot;
    });

    const updateCarouselUI = () => {
      if (track) {
        track.style.transform = `translateX(-${slideIndex * 100}%)`;
      }
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === slideIndex);
        dot.setAttribute('aria-selected', String(idx === slideIndex));
      });
      if (counterEl) {
        counterEl.textContent = `${slideIndex + 1} / ${slides.length}`;
      }
    };

    const goToSlide = (nextIdx) => {
      slideIndex = (nextIdx + slides.length) % slides.length;
      updateCarouselUI();
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (!isAutoplaying) return;
      autoplayTimer = setInterval(() => {
        goToSlide(slideIndex + 1);
      }, 4500);
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    if (prevSlideBtn) {
      prevSlideBtn.addEventListener('click', () => {
        goToSlide(slideIndex - 1);
        startAutoplay();
      });
    }

    if (nextSlideBtn) {
      nextSlideBtn.addEventListener('click', () => {
        goToSlide(slideIndex + 1);
        startAutoplay();
      });
    }

    if (autoplayBtn) {
      autoplayBtn.textContent = isAutoplaying ? 'Pause' : 'Play';
      autoplayBtn.setAttribute('aria-pressed', String(isAutoplaying));

      autoplayBtn.addEventListener('click', () => {
        isAutoplaying = !isAutoplaying;
        autoplayBtn.textContent = isAutoplaying ? 'Pause' : 'Play';
        autoplayBtn.setAttribute('aria-pressed', String(isAutoplaying));
        if (isAutoplaying) {
          startAutoplay();
        } else {
          stopAutoplay();
        }
      });
    }

    // Pause autoplay while user interacts with carousel
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);

    // Touch swipe support for mobile devices
    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff > 0 ? slideIndex + 1 : slideIndex - 1);
        startAutoplay();
      }
    }, { passive: true });

    updateCarouselUI();
    startAutoplay();
  }

  /* ==========================================================================
     6. GALLERY CATEGORY FILTERING & LIGHTBOX MODAL
     ========================================================================== */
  const galleryFilterBtns = document.querySelectorAll('[data-gallery-filter]');
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  const lightboxModal = document.querySelector('.lightbox-modal');

  if (galleryFilterBtns.length > 0 && galleryCards.length > 0) {
    galleryFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        galleryFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-gallery-filter');
        galleryCards.forEach((card) => {
          const cat = card.getAttribute('data-gallery-category');
          const matches = filterValue === 'all' || cat === filterValue;
          card.style.display = matches ? 'block' : 'none';
          if (matches) card.classList.add('reveal-visible');
        });
      });
    });
  }

  if (galleryCards.length > 0 && lightboxModal) {
    const lightboxImg = lightboxModal.querySelector('.lightbox-image');
    const lightboxTitle = lightboxModal.querySelector('.lightbox-title');
    const lightboxCounter = lightboxModal.querySelector('.lightbox-counter');
    const closeBtn = lightboxModal.querySelector('.lightbox-close-btn');
    const prevBtn = lightboxModal.querySelector('.lightbox-prev-btn');
    const nextBtn = lightboxModal.querySelector('.lightbox-next-btn');

    let activeItems = [];
    let currentIndex = 0;

    const getVisibleGalleryItems = () => {
      return galleryCards
        .filter((card) => card.style.display !== 'none')
        .map((card) => {
          const img = card.querySelector('.gallery-image');
          const titleEl = card.querySelector('.gallery-item-title');
          return {
            card,
            src: img ? img.getAttribute('src') : '',
            title: titleEl ? titleEl.textContent.trim() : (img ? img.alt : 'Gallery Photo')
          };
        });
    };

    const updateLightbox = (index) => {
      if (activeItems.length === 0) return;
      if (index < 0) index = activeItems.length - 1;
      if (index >= activeItems.length) index = 0;
      currentIndex = index;

      const item = activeItems[currentIndex];
      if (lightboxImg) {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title;
      }
      if (lightboxTitle) {
        lightboxTitle.textContent = item.title;
      }
      if (lightboxCounter) {
        lightboxCounter.textContent = `${currentIndex + 1} of ${activeItems.length}`;
      }
    };

    const openLightboxForCard = (clickedCard) => {
      activeItems = getVisibleGalleryItems();
      const idx = activeItems.findIndex((item) => item.card === clickedCard);
      updateLightbox(idx >= 0 ? idx : 0);
      lightboxModal.classList.add('active');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      lightboxModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    galleryCards.forEach((card) => {
      card.addEventListener('click', () => openLightboxForCard(card));
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightboxForCard(card);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateLightbox(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateLightbox(currentIndex + 1);
      });
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-content-box')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!lightboxModal.classList.contains('active')) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        updateLightbox(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        updateLightbox(currentIndex + 1);
      }
    });
  }

  /* ==========================================================================
     7. EVENTS SEARCH, FILTERING, SORTING & DETAILS MODAL (EVENTS PAGE)
     ========================================================================== */
  const eventsGrid = document.querySelector('.events-grid');
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const eventSearchInput = document.getElementById('eventSearchInput');
  const eventSortSelect = document.getElementById('eventSortSelect');
  const eventsResultsMeta = document.getElementById('eventsResultsMeta');
  const eventsEmptyState = document.getElementById('eventsEmptyState');
  const resetEventFiltersBtn = document.getElementById('resetEventFiltersBtn');
  const eventModal = document.querySelector('.event-modal');

  if (eventsGrid && filterBtns.length > 0) {
    const eventCards = Array.from(eventsGrid.querySelectorAll('.event-card'));
    let activeCategory = 'all';

    const applyEventFiltersAndSort = () => {
      const query = eventSearchInput ? eventSearchInput.value.trim().toLowerCase() : '';
      const sortMode = eventSortSelect ? eventSortSelect.value : 'date-asc';

      // Sort DOM order cleanly
      const sortedCards = [...eventCards].sort((a, b) => {
        const dateA = a.getAttribute('data-date') || '';
        const dateB = b.getAttribute('data-date') || '';
        const titleA = (a.getAttribute('data-title') || '').toLowerCase();
        const titleB = (b.getAttribute('data-title') || '').toLowerCase();

        if (sortMode === 'date-desc') return dateB.localeCompare(dateA);
        if (sortMode === 'title-asc') return titleA.localeCompare(titleB);
        return dateA.localeCompare(dateB);
      });

      let visibleCount = 0;
      sortedCards.forEach((card) => {
        eventsGrid.appendChild(card);

        const cardCategory = card.getAttribute('data-category');
        const textContent = card.textContent.toLowerCase();
        const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
        const matchesQuery = !query || textContent.includes(query);

        if (matchesCategory && matchesQuery) {
          card.style.display = 'flex';
          card.classList.add('reveal-visible');
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (eventsResultsMeta) {
        eventsResultsMeta.textContent = `Showing ${visibleCount} of ${eventCards.length} events`;
      }
      if (eventsEmptyState) {
        eventsEmptyState.classList.toggle('visible', visibleCount === 0);
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-filter') || 'all';
        applyEventFiltersAndSort();
      });
    });

    if (eventSearchInput) {
      eventSearchInput.addEventListener('input', applyEventFiltersAndSort);
    }

    if (eventSortSelect) {
      eventSortSelect.addEventListener('change', applyEventFiltersAndSort);
    }

    if (resetEventFiltersBtn) {
      resetEventFiltersBtn.addEventListener('click', () => {
        activeCategory = 'all';
        filterBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-filter') === 'all'));
        if (eventSearchInput) eventSearchInput.value = '';
        if (eventSortSelect) eventSortSelect.value = 'date-asc';
        applyEventFiltersAndSort();
      });
    }
  }

  // Event Details Modal
  if (eventModal) {
    const modalCloseBtn = eventModal.querySelector('.event-modal-close');
    const modalImg = eventModal.querySelector('.event-modal-img');
    const modalTag = eventModal.querySelector('.event-modal-tag');
    const modalTitle = eventModal.querySelector('.event-modal-title');
    const modalDate = eventModal.querySelector('.event-modal-date');
    const modalLocation = eventModal.querySelector('.event-modal-location');
    const modalDesc = eventModal.querySelector('.event-modal-desc');
    const reserveBtn = document.getElementById('reserveEventSpotBtn');
    const rsvpFeedback = document.getElementById('eventRsvpFeedback');
    const detailButtons = document.querySelectorAll('.btn-view-event');

    const openEventModal = (card) => {
      const img = card.querySelector('.event-image');
      const tag = card.querySelector('.event-badge-tag');
      const title = card.querySelector('.event-title');
      const dateEl = card.querySelector('.meta-date');
      const locEl = card.querySelector('.meta-location');
      const desc = card.querySelector('.event-desc');

      if (modalImg && img) modalImg.src = img.src;
      if (modalTag && tag) modalTag.textContent = tag.textContent;
      if (modalTitle && title) modalTitle.textContent = title.textContent;
      if (modalDate && dateEl) modalDate.textContent = dateEl.textContent;
      if (modalLocation && locEl) modalLocation.textContent = locEl.textContent;
      if (modalDesc && desc) {
        modalDesc.textContent = card.getAttribute('data-full-desc') || desc.textContent;
      }

      if (rsvpFeedback) rsvpFeedback.style.display = 'none';
      if (reserveBtn) {
        reserveBtn.disabled = false;
        reserveBtn.textContent = 'Reserve Free Spot';
      }

      eventModal.classList.add('active');
      eventModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeEventModal = () => {
      eventModal.classList.remove('active');
      eventModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    detailButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = btn.closest('.event-card');
        if (card) openEventModal(card);
      });
    });

    if (reserveBtn) {
      reserveBtn.addEventListener('click', () => {
        if (rsvpFeedback) rsvpFeedback.style.display = 'block';
        reserveBtn.disabled = true;
        reserveBtn.textContent = 'Spot Reserved';
      });
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeEventModal);

    eventModal.addEventListener('click', (e) => {
      if (e.target === eventModal) closeEventModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && eventModal.classList.contains('active')) {
        closeEventModal();
      }
    });
  }

  /* ==========================================================================
     8. CONTACT FORM VALIDATION, CHARACTER COUNTER & TIER AUTO-SELECT
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const successBanner = document.getElementById('formSuccessBanner');

  if (contactForm) {
    // Enable custom client-side validation while keeping native attributes as fallback
    contactForm.setAttribute('novalidate', 'true');

    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('emailAddress');
    const phoneInput = document.getElementById('phoneNumber');
    const subjectSelect = document.getElementById('inquirySubject');
    const messageInput = document.getElementById('messageText');
    const charCountEl = document.getElementById('messageCharCount');
    const tierButtons = document.querySelectorAll('.tier-select-btn');

    const updateCharCounter = () => {
      if (!messageInput || !charCountEl) return;
      const len = messageInput.value.length;
      charCountEl.textContent = `${len} / 500 characters`;
      charCountEl.classList.toggle('valid', len >= 10);
    };

    if (messageInput) {
      messageInput.addEventListener('input', updateCharCounter);
      updateCharCounter();
    }

    // Auto-select subject & starter note when clicking a membership tier card
    tierButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const tierName = btn.getAttribute('data-tier');
        const subjectVal = btn.getAttribute('data-subject');

        if (subjectSelect && subjectVal) {
          subjectSelect.value = subjectVal;
        }
        if (messageInput && !messageInput.value.trim() && tierName) {
          messageInput.value = `Hello Nexus Team, I would like to apply for the ${tierName} membership tier.`;
          updateCharCounter();
        }
        contactForm.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        if (nameInput) {
          setTimeout(() => nameInput.focus(), 300);
        }
      });
    });

    const isValidEmail = (email) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(String(email).toLowerCase());
    };

    const isValidPhone = (phone) => {
      if (!phone) return true;
      const re = /^[\d\s+\-()]{7,20}$/;
      return re.test(String(phone).trim());
    };

    const setError = (inputElement, message) => {
      const group = inputElement.closest('.form-group');
      if (group) {
        group.classList.add('has-error');
        const errSpan = group.querySelector('.field-error-msg');
        if (errSpan) errSpan.textContent = message;
      }
      inputElement.classList.add('input-error');
    };

    const clearError = (inputElement) => {
      const group = inputElement.closest('.form-group');
      if (group) group.classList.remove('has-error');
      inputElement.classList.remove('input-error');
    };

    [nameInput, emailInput, phoneInput, subjectSelect, messageInput].forEach((input) => {
      if (input) {
        input.addEventListener('input', () => clearError(input));
        input.addEventListener('change', () => clearError(input));
      }
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        setError(nameInput, 'Please provide your full name (minimum 2 characters).');
        isValid = false;
      } else {
        clearError(nameInput);
      }

      if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
        setError(emailInput, 'Please enter a valid email address (e.g., name@example.com).');
        isValid = false;
      } else {
        clearError(emailInput);
      }

      if (phoneInput && phoneInput.value.trim() && !isValidPhone(phoneInput.value.trim())) {
        setError(phoneInput, 'Please enter a valid phone number format.');
        isValid = false;
      } else if (phoneInput) {
        clearError(phoneInput);
      }

      if (subjectSelect && !subjectSelect.value) {
        setError(subjectSelect, 'Please select an inquiry subject.');
        isValid = false;
      } else if (subjectSelect) {
        clearError(subjectSelect);
      }

      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        setError(messageInput, 'Please enter a message of at least 10 characters.');
        isValid = false;
      } else {
        clearError(messageInput);
      }

      if (!isValid) {
        const firstError = contactForm.querySelector('.input-error');
        if (firstError) firstError.focus();
        return;
      }

      const submittedName = nameInput.value.trim();
      const selectedTopic = subjectSelect && subjectSelect.selectedIndex >= 0
        ? subjectSelect.options[subjectSelect.selectedIndex].text
        : 'Community Membership';

      if (successBanner) {
        const namePlaceholder = successBanner.querySelector('.success-user-name');
        const subjectPlaceholder = successBanner.querySelector('.success-subject-label');
        if (namePlaceholder) namePlaceholder.textContent = submittedName;
        if (subjectPlaceholder) subjectPlaceholder.textContent = selectedTopic;
        successBanner.classList.add('visible');
        successBanner.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
      }

      contactForm.reset();
      updateCharCounter();
    });
  }

  /* ==========================================================================
     9. FOOTER NEWSLETTER SUBSCRIPTION FEEDBACK
     ========================================================================== */
  const newsletterForm = document.querySelector('.footer-newsletter-form');
  if (newsletterForm) {
    const newsletterInput = newsletterForm.querySelector('.footer-newsletter-input');
    const feedbackMsg = document.querySelector('.newsletter-feedback');

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (newsletterInput && newsletterInput.value.trim() && feedbackMsg) {
        feedbackMsg.classList.add('visible');
        feedbackMsg.textContent = '✓ Subscribed! You will receive our monthly community digest.';
        newsletterInput.value = '';
        setTimeout(() => {
          feedbackMsg.classList.remove('visible');
        }, 5000);
      }
    });
  }
});
