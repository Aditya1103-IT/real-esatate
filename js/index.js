  
    // Initialize Lucide Icons
    lucide.createIcons();

    document.addEventListener('DOMContentLoaded', () => {
      // Elements
      const mobileMenuButton = document.getElementById('mobile-menu-button');
      const mobileMenu = document.getElementById('mobile-menu');
      const menuIcon = document.getElementById('menu-icon');

      const modal = document.getElementById('modal');
      const modalTitle = document.getElementById('modal-title');
      const modalMessage = document.getElementById('modal-message');
      const modalCloseBtn = document.getElementById('modal-close-btn');

      // Mobile menu toggle
      mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuIcon.setAttribute('data-lucide', mobileMenu.classList.contains('active') ? 'x' : 'menu');
        lucide.createIcons();
      });
      // Close on link click
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('active');
          menuIcon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        });
      });

      // Modal helpers
      const openModal = (title, message) => {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      };
      const closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      };
      modalCloseBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

      // Interactive button handlers
      const ids = ['sell-house-btn','find-house-btn','sell-house-btn-mobile','find-house-btn-mobile','discount-btn','request-call-btn','request-call-dream-house-btn','view-all-btn'];
      ids.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', () => openModal('Request Received', 'Thank you for your interest! Our team will get back to you shortly.'));
      });

      // Search modal
      document.getElementById('search-btn').addEventListener('click', () => {
        const location = document.getElementById('location-select').value;
        const type = document.getElementById('property-type-select').value;
        openModal('Search Initiated', `Searching for a ${type.toLowerCase()} in ${location}. We will contact you with the best offers.`);
      });

      // Newsletter
      document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletter-email').value.trim();
        if (email) {
          openModal('Subscription Successful!', `Thank you for subscribing. We've sent a confirmation to ${email}.`);
          document.getElementById('newsletter-email').value = '';
        }
      });

      // Tabs filtering
      const tabs = document.querySelectorAll('#properties-tabs button');
      const properties = document.querySelectorAll('#properties-grid .property-card');
      let currentFilter = 'commercial';

      const applyFilter = (filter) => {
        currentFilter = filter;
        properties.forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !show);
        });
      };
      // Initial filter
      applyFilter(currentFilter);

      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('tab-active'));
          tab.classList.add('tab-active');
          applyFilter(tab.dataset.filter);
        });
      });

      // Testimonials slider
      const container = document.getElementById('testimonials-container');
      const prev = document.getElementById('prev-testimonial');
      const next = document.getElementById('next-testimonial');
      const prevM = document.getElementById('prev-testimonial-m');
      const nextM = document.getElementById('next-testimonial-m');
      const cards = container.children;

      const getItemsToShow = () => window.innerWidth < 768 ? 1 : 2;
      let itemsToShow = getItemsToShow();
      const totalItems = cards.length;
      let currentIndex = 0;
      let maxIndex = Math.max(0, Math.ceil(totalItems / itemsToShow) - 1);

      const update = () => {
        const offset = currentIndex * (100 / itemsToShow);
        container.style.transform = `translateX(-${offset}%)`;
      };
      const goNext = () => { currentIndex = (currentIndex + 1) > maxIndex ? 0 : currentIndex + 1; update(); };
      const goPrev = () => { currentIndex = (currentIndex - 1) < 0 ? maxIndex : currentIndex - 1; update(); };

      [next, nextM].forEach(btn => btn && btn.addEventListener('click', goNext));
      [prev, prevM].forEach(btn => btn && btn.addEventListener('click', goPrev));

      // Recompute on resize
      window.addEventListener('resize', () => {
        const before = itemsToShow;
        itemsToShow = getItemsToShow();
        if (itemsToShow !== before) {
          maxIndex = Math.max(0, Math.ceil(totalItems / itemsToShow) - 1);
          currentIndex = Math.min(currentIndex, maxIndex);
          update();
        }
      });
    });
  