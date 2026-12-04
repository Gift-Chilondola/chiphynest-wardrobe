const collections = [
  {
    name: 'Smart Trousers',
    description: 'Refined cuts in loopless and jersey styles for polished daily wear.',
    items: 8,
    image: 'images/loopless-black.jpg',
  },
  {
    name: 'Smart Polo Shirts',
    description: 'Crisp polos with easy layering and elegant color choices.',
    items: 4,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Modest Long Dresses',
    description: 'Graceful designs with comfort, movement, and timeless appeal.',
    items: 4,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Smart Shoes',
    description: 'Sophisticated footwear that completes every formal look.',
    items: 4,
    image: 'images/shoe-new.jpg',
  },
];

const sliderImages = [
  { src: 'images/loopless-trousers.jpg.jpg', alt: 'Smart loopless trousers - black', title: 'Loopless Trousers', caption: 'Classic black trousers for a sharp everyday look.' },
  { src: 'images/loopless-blue.jpg', alt: 'Smart loopless trousers - blue', title: 'Blue Loopless Trousers', caption: 'A versatile blue shade with polished structure.' },
  { src: 'images/loopless-black.jpg', alt: 'Smart loopless trousers - charcoal', title: 'Tailored Trousers', caption: 'Polished structure with refined comfort.' },
  { src: 'images/loopless-charcoal.jpg', alt: 'Smart loopless trousers - charcoal', title: 'Charcoal Trousers', caption: 'A neutral essential for smart outfits.' },
  { src: 'images/jersey-blue.jpg', alt: 'Smart jersey trousers - blue', title: 'Jersey Trousers', caption: 'Comfortable trousers with an easy fit.' },
  { src: 'images/jersey-darkb.jpg', alt: 'Smart jersey trousers - dark blue', title: 'Dark Blue Jersey', caption: 'Smart casual style with lasting comfort.' },
  { src: 'images/jersey-brown.jpg', alt: 'Smart jersey trousers - brown', title: 'Brown Jersey Trousers', caption: 'Warm color with a refined finish.' },
  { src: 'images/jersey-grey.jpg', alt: 'Smart jersey trousers - grey', title: 'Grey Jersey Trousers', caption: 'A versatile neutral wardrobe choice.' },
  { src: 'images/shirt1 (1).jpg.jpg', alt: 'Smart polo shirt - blue', title: 'Blue Polo Shirt', caption: 'Crisp style for smart casual wear.' },
  { src: 'images/shirt1 (2).jpg.jpg', alt: 'Smart polo shirt - white', title: 'White Polo Shirt', caption: 'Fresh and timeless everyday styling.' },
  { src: 'images/shirt1 (3).jpg.jpg', alt: 'Smart polo shirt - dark blue', title: 'Dark Blue Polo', caption: 'A confident color with elegant detail.' },
  { src: 'images/dress5.jpg.png', alt: 'Modest long dress - navy', title: 'Navy Long Dress', caption: 'Graceful modest style for special occasions.' },
  { src: 'images/dress1.jpg.png', alt: 'Modest long dress - emerald', title: 'Emerald Long Dress', caption: 'Elegant color with comfortable movement.' },
  { src: 'images/dress2.jpg.png', alt: 'Modest long dress - wine', title: 'Wine Long Dress', caption: 'A rich, sophisticated occasion look.' },
  { src: 'images/dress3.jpg.png', alt: 'Modest long dress - charcoal', title: 'Charcoal Long Dress', caption: 'Timeless elegance with subtle detail.' },
  { src: 'images/dress4.jpg.png', alt: 'Modest long dress - navy blue', title: 'Blue Modest Dress', caption: 'Flowing style designed for comfort.' },
  { src: 'images/dress6.jpg.png', alt: 'Modest long dress - dusty rose', title: 'Dusty Rose Dress', caption: 'Soft color with graceful appeal.' },
  { src: 'images/shoe-black.jpg', alt: 'Smart shoe - black', title: 'Classic Black Shoes', caption: 'Formal footwear for polished looks.' },
  { src: 'images/shoe-new.jpg', alt: 'Smart shoe - brown', title: 'Statement Footwear', caption: 'Classic brown details that complete the look.' },
  { src: 'images/black1.jpg.jpg', alt: 'Smart shoe - black leather', title: 'Black Leather Shoes', caption: 'Elegant leather footwear with refined finish.' },
  { src: 'images/black-last.jpg.jpg', alt: 'Smart shoe - brown leather', title: 'Brown Leather Shoes', caption: 'Warm leather style for formal occasions.' },
];

let activeCollectionIndex = 0;
let previewStyle = 0;
let sliderIndex = 0;
const previewColors = ['text-amber-900', 'text-rose-700', 'text-emerald-700'];

function getCollectionByIndex(index) {
  return collections[index] || collections[0];
}

function renderCollectionCard(collection) {
  const featuredCard = document.getElementById('featured-card');
  const demoStatus = document.getElementById('demo-status');

  featuredCard.innerHTML = `
    <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-sm font-semibold text-amber-700">${collection.name}</p>
        <p class="text-gray-700">${collection.description}</p>
      </div>
      <div class="rounded-2xl bg-white px-4 py-3 shadow-sm">
        <p class="text-xs uppercase tracking-[0.2em] text-gray-500">Items in view</p>
        <p class="text-2xl font-semibold text-amber-900">${collection.items}</p>
      </div>
    </div>
    <img src="${collection.image}" alt="Preview for ${collection.name}" class="mt-3 h-40 w-full rounded-2xl object-cover" />
  `;

  demoStatus.textContent = `Showing ${collection.name}.`;
}

function showFeaturedCollection(index) {
  activeCollectionIndex = index;
  const selectedCollection = getCollectionByIndex(activeCollectionIndex);
  renderCollectionCard(selectedCollection);
}

function changePreviewStyle() {
  const featuredCard = document.getElementById('featured-card');
  const previewHeading = featuredCard.querySelector('.text-sm.font-semibold');
  const previewText = featuredCard.querySelector('p');

  previewStyle = (previewStyle + 1) % previewColors.length;
  const selectedColor = previewColors[previewStyle];

  if (previewHeading) {
    previewHeading.className = `text-sm font-semibold ${selectedColor}`;
  }

  if (previewText) {
    previewText.className = `text-gray-700 ${selectedColor}`;
  }

  const image = featuredCard.querySelector('img');
  if (image) {
    image.src = collections[activeCollectionIndex].image;
  }

  if (previewHeading) {
    previewHeading.setAttribute('aria-live', 'polite');
  }
}

function renderSlider() {
  const slider = document.getElementById('image-slider');
  const slide = sliderImages[sliderIndex];

  slider.innerHTML = `
    <img src="${slide.src}" alt="${slide.alt}" class="h-full w-full object-cover" />
    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
    <div class="absolute bottom-0 left-0 p-5 text-white">
      <h4 class="text-xl font-semibold">${slide.title}</h4>
      <p class="text-sm">${slide.caption}</p>
    </div>
  `;
}

function showNextSlide() {
  sliderIndex = (sliderIndex + 1) % sliderImages.length;
  renderSlider();
}

function showPreviousSlide() {
  sliderIndex = (sliderIndex - 1 + sliderImages.length) % sliderImages.length;
  renderSlider();
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('show-featured-btn');
  const styleButton = document.getElementById('style-preview-btn');
  const form = document.getElementById('inquiry-form');
  const formMessage = document.getElementById('form-message');
  const prevButton = document.getElementById('slider-prev');
  const nextButton = document.getElementById('slider-next');
  const navLinks = document.querySelectorAll('.category-nav a');
  const faqButtons = document.querySelectorAll('.faq-question');
  const menuToggle = document.getElementById('menu-toggle');
  const siteMenu = document.getElementById('site-menu');

  document.querySelectorAll('.menu-item').forEach((card) => {
    const image = card.querySelector('img');
    const info = card.querySelector('.info');
    if (!image || !info) return;

    const label = image.alt.replace(/^Smart |^Modest /, '').replace(/ - .*/, '');
    info.innerHTML = `
      <div class="mt-3 flex items-center justify-between gap-3">
        <h4 class="text-sm font-semibold text-[#25211e]">${label}</h4>
        <a class="rounded-full border border-[#d8cbb7] px-3 py-2 text-xs font-bold text-[#80603f] no-underline"
           href="https://wa.me/260966406892?text=${encodeURIComponent(`Hello Chiphynest, I am interested in ${label}.`)}"
           target="_blank" rel="noopener noreferrer">Inquire</a>
      </div>
    `;
  });

  const closeMenu = () => {
    siteMenu.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  };

  const collectionIds = ['smart-trousers', 'smart-polo-shirts', 'modest-long-dresses', 'smart-shoes'];

  const showMenuSection = (targetId) => {
    const projectsSection = document.getElementById('projects');

    projectsSection.classList.add('hidden');
    collectionIds.forEach((id) => {
      document.getElementById(id).classList.add('hidden');
    });

    if (targetId === 'projects') {
      projectsSection.classList.remove('hidden');
    } else if (collectionIds.includes(targetId)) {
      document.getElementById(targetId).classList.remove('hidden');
    }
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      closeMenu();
    } else {
      siteMenu.classList.remove('hidden');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Close navigation menu');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!siteMenu.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  button.addEventListener('click', () => {
    const nextIndex = (activeCollectionIndex + 1) % collections.length;
    showFeaturedCollection(nextIndex);
  });

  styleButton.addEventListener('click', changePreviewStyle);

  prevButton.addEventListener('click', showPreviousSlide);
  nextButton.addEventListener('click', showNextSlide);

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = link.getAttribute('href').replace('#', '');
      showMenuSection(targetId);
      scrollToSection(targetId);
      closeMenu();
    });
  });

  document.querySelectorAll('[data-section-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = link.dataset.sectionLink;
      showMenuSection(targetId);
      scrollToSection(targetId);
    });
  });

  faqButtons.forEach((buttonItem) => {
    buttonItem.addEventListener('click', () => {
      const answer = buttonItem.nextElementSibling;
      const icon = buttonItem.querySelector('i');

      const isOpen = !answer.classList.contains('hidden');

      document.querySelectorAll('.faq-answer').forEach((item) => {
        item.classList.add('hidden');
      });
      document.querySelectorAll('.faq-question i').forEach((item) => {
        item.className = 'fas fa-plus text-amber-700';
      });

      if (!isOpen) {
        answer.classList.remove('hidden');
        icon.className = 'fas fa-minus text-amber-700';
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('customer-name');
    const emailInput = document.getElementById('customer-email');
    const interestInput = document.getElementById('interest');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const interest = interestInput.value;

    if (!name || !email || !interest) {
      formMessage.textContent = 'Please fill in all required fields before submitting.';
      formMessage.className = 'block rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.className = 'block rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700';
      return;
    }

    formMessage.textContent = `Thanks, ${name}! Your request for ${interest} has been received.`;
    formMessage.className = 'block rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-700';
    const inquiryMessage = `Hello Chiphynest Wardrobe, my name is ${name}. I am interested in ${interest}. My email is ${email}.`;
    window.open(`https://wa.me/260966406892?text=${encodeURIComponent(inquiryMessage)}`, '_blank', 'noopener,noreferrer');
    form.reset();
  });

  renderSlider();
  showFeaturedCollection(0);

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) {
    showMenuSection(initialHash);
  }

  window.setInterval(showNextSlide, 5000);
});
