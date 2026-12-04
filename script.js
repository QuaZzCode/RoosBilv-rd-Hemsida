document.addEventListener('DOMContentLoaded', () => {
  // 1. Sätt aktuellt årtal i footern
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobilmeny (Hamburgermeny)
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-links a, .nav-cta');

  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Skugga på navbar vid skroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // 4. Priskalkylator utifrån bilstorlek
  const sizeButtons = document.querySelectorAll('.size-btn');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const carSizeSelect = document.getElementById('carSize');

  const sizeLabelMap = {
    small: 'Småbil / Sedan',
    medium: 'Kombi / SUV',
    large: 'Stor SUV / Transport',
  };

  let currentSizeKey = 'small';

  sizeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      currentSizeKey = btn.dataset.size;

      priceAmounts.forEach((priceEl) => {
        const newPrice = priceEl.dataset[currentSizeKey];
        if (newPrice) {
          priceEl.textContent = newPrice;
        }
      });

      // Synka även med bokningsformuläret
      if (carSizeSelect) {
        carSizeSelect.value = sizeLabelMap[currentSizeKey];
      }
    });
  });

  // 5. Klick på "Välj detta paket" -> förifyll och skrolla till bokning
  const packageButtons = document.querySelectorAll('.select-package-btn');
  const serviceSelect = document.getElementById('serviceSelect');
  const formCard = document.getElementById('formCard');
  const bookingSection = document.getElementById('boka');

  packageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedPkg = btn.dataset.package;
      if (serviceSelect) serviceSelect.value = selectedPkg;
      if (carSizeSelect) carSizeSelect.value = sizeLabelMap[currentSizeKey];

      bookingSection.scrollIntoView({ behavior: 'smooth' });

      // Ge formuläret en tydlig visuell markering
      formCard.classList.add('highlight');
      setTimeout(() => formCard.classList.remove('highlight'), 1400);
    });
  });

  // 6. Filtrering av bildgalleri
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      galleryItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  // 7. Lightbox för att förstora bilbilder
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = item.dataset.title;
      lightboxDesc.textContent = item.dataset.desc;
      lightboxTag.textContent = item.dataset.tag;

      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  // 8. Hantering av bokningsformuläret
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');
  const successText = document.getElementById('successText');
  const resetFormBtn = document.getElementById('resetFormBtn');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('customerName').value.trim();
    const car = document.getElementById('carModel').value.trim();
    const pkg = serviceSelect.value;
    const size = carSizeSelect.value;

    successText.textContent =
      `Tack ${name}! Vi har tagit emot din förfrågan för "${pkg}" (${size}) till din ${car}. Vi hör av oss inom kort för att bekräfta din tid.`;

    bookingForm.hidden = true;
    formSuccess.hidden = false;
  });

  resetFormBtn.addEventListener('click', () => {
    bookingForm.reset();
    bookingForm.hidden = false;
    formSuccess.hidden = true;
  });

  // 9. Mjuka scroll-animationer (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
});