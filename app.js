// --- PRODUCT INVENTORY DATA ---
const PRODUCTS = [
  {
    id: 'p1',
    name: 'Lavender & Clay Self-Care Set',
    category: 'Spa & Relaxation',
    price: 75.00,
    image: 'assets/wellness.png',
    description: 'A luxurious collection designed to soothe the senses. Contains French mineral clay mask, lavender soap, organic bathing salts, and a hand-dipped lavender soy candle.',
    rating: 5,
    tagRecipient: 'her',
    tagOccasion: 'birthday',
    tagVibe: 'wellness'
  },
  {
    id: 'p2',
    name: 'Morning Roast Coffee Ritual',
    category: 'Coffee & Delicacies',
    price: 65.00,
    image: 'assets/gourmet.png',
    description: 'Perfect for morning curators. Includes single-origin dark roast beans, heavy golden brass scoop, chocolate-covered coffee beans, and double-wall glasses.',
    rating: 5,
    tagRecipient: 'him',
    tagOccasion: 'thank-you',
    tagVibe: 'gourmet'
  },
  {
    id: 'p3',
    name: 'Executive Writer Desk Set',
    category: 'Executive Styling',
    price: 95.00,
    image: 'assets/corporate.png',
    description: 'Elevate their working space. Contains a hand-bound leather planner, sleek brass writing pen, custom geometric paperweights, and a designer thermal vacuum flask.',
    rating: 5,
    tagRecipient: 'corporate',
    tagOccasion: 'congrats',
    tagVibe: 'corporate'
  },
  {
    id: 'p4',
    name: 'Botanical Garden Gift Box',
    category: 'Spa & Relaxation',
    price: 85.00,
    image: 'assets/hero.png',
    description: 'Celebrate botanical beauty. Contains chamomile flower tea blend, brass infuser basket, raw honeycomb jar with wooden server, and clean wild rose soy candle.',
    rating: 5,
    tagRecipient: 'anyone',
    tagOccasion: 'birthday',
    tagVibe: 'wellness'
  },
  {
    id: 'p5',
    name: 'Sweet Retreat Chocolate Box',
    category: 'Coffee & Delicacies',
    price: 45.00,
    image: 'assets/gourmet.png',
    description: 'A flight of award-winning artisan chocolate bars, sea-salt caramels, and maple glazed pecan clusters in a luxury copper-foil box.',
    rating: 5,
    tagRecipient: 'anyone',
    tagOccasion: 'thank-you',
    tagVibe: 'gourmet'
  },
  {
    id: 'p6',
    name: 'The Minimalist Stationery Kit',
    category: 'Executive Styling',
    price: 55.00,
    image: 'assets/corporate.png',
    description: 'For creative sketching and planning. Features linen cardstocks, gold-plated clips, heavy cotton sketchbook, and matching black fine-liners.',
    rating: 5,
    tagRecipient: 'anyone',
    tagOccasion: 'congrats',
    tagVibe: 'stationery'
  }
];

// --- ARTISANAL BUILDER ITEMS ---
const BUILDER_ITEMS = [
  { id: 'bi1', name: 'Scented Soy Candle', price: 12.00, image: 'assets/wellness.png' },
  { id: 'bi2', name: 'Artisanal Dark Chocolate', price: 8.00, image: 'assets/gourmet.png' },
  { id: 'bi3', name: 'Handmade Organic Soap', price: 7.00, image: 'assets/wellness.png' },
  { id: 'bi4', name: 'Fine Leather Notebook', price: 15.00, image: 'assets/corporate.png' },
  { id: 'bi5', name: 'Golden Brass Scoop', price: 10.00, image: 'assets/gourmet.png' },
  { id: 'bi6', name: 'Organic Chamomile Tea', price: 9.00, image: 'assets/hero.png' }
];

// --- APPLICATION STATE ---
let cart = JSON.parse(localStorage.getItem('auragifts_cart')) || [];
let currentQuizStep = 1;
let quizAnswers = { recipient: '', occasion: '', vibe: '' };

let builderState = {
  step: 1,
  box: { style: 'kraft', name: 'Classic Kraft Box', price: 15.00 },
  filling: { style: 'wood', name: 'Natural Wood Wool', price: 2.00 },
  items: [], // max 6 items
  card: { style: 'thanks', name: 'Thank You Greeting Card', price: 0.00, message: '' }
};

// --- DOM ELEMENTS ---
const elements = {
  header: document.getElementById('site-header'),
  mobileToggle: document.getElementById('mobile-toggle'),
  navMenu: document.getElementById('nav-menu'),
  
  // Cart
  cartOverlay: document.getElementById('cart-overlay'),
  cartDrawer: document.getElementById('cart-drawer'),
  btnOpenCart: document.getElementById('btn-open-cart'),
  btnCloseCart: document.getElementById('btn-close-cart'),
  cartItemsList: document.getElementById('cart-items-list'),
  cartEmptyMsg: document.getElementById('cart-empty-msg'),
  cartTotalPrice: document.getElementById('cart-total-price'),
  cartCounter: document.getElementById('cart-counter'),
  btnCheckout: document.getElementById('btn-checkout'),
  
  // Featured Products
  productsGrid: document.getElementById('featured-products-grid'),
  
  // Quick View Modal
  qvOverlay: document.getElementById('quickview-overlay'),
  btnCloseQv: document.getElementById('btn-close-qv'),
  qvImg: document.getElementById('qv-modal-img'),
  qvCategory: document.getElementById('qv-modal-category'),
  qvTitle: document.getElementById('qv-modal-title'),
  qvPrice: document.getElementById('qv-modal-price'),
  qvDesc: document.getElementById('qv-modal-desc'),
  btnQvAddCart: document.getElementById('btn-qv-add-cart'),
  
  // Gift Finder Quiz Modal
  quizOverlay: document.getElementById('quiz-overlay'),
  btnOpenQuiz: document.getElementById('btn-open-quiz'),
  btnCloseQuiz: document.getElementById('btn-close-quiz'),
  quizProgressBar: document.getElementById('quiz-progress-bar'),
  quizSteps: document.querySelectorAll('[data-quiz-step]'),
  quizAnswerCards: document.querySelectorAll('.quiz-answer-card'),
  btnQuizPrev: document.getElementById('btn-quiz-prev'),
  btnQuizNext: document.getElementById('btn-quiz-next'),
  quizResultsGrid: document.getElementById('quiz-results-grid'),
  
  // Quick Finder Hero Widget
  dropdownRecipient: document.getElementById('dropdown-recipient'),
  dropdownOccasion: document.getElementById('dropdown-occasion'),
  dropdownVibe: document.getElementById('dropdown-vibe'),
  btnQuickFind: document.getElementById('btn-quick-find'),
  
  // Gift Box Builder
  box3D: document.getElementById('box-3d-model'),
  boxFilling: document.getElementById('box-filling-inside'),
  boxItemsContainer: document.getElementById('box-items-container'),
  boxLabel: document.getElementById('box-label'),
  builderStepStatus: document.getElementById('builder-step-status'),
  builderSubtotal: document.getElementById('builder-subtotal'),
  btnAddCustomBox: document.getElementById('btn-add-custom-box'),
  builderSteps: document.querySelectorAll('.step-content'),
  builderNodes: document.querySelectorAll('.step-node'),
  btnBuilderPrev: document.getElementById('btn-builder-prev'),
  btnBuilderNext: document.getElementById('btn-builder-next'),
  builderItemsGrid: document.getElementById('builder-items-grid-container'),
  builderCardMsg: document.getElementById('builder-card-msg'),
  
  // Testimonial
  testimonialsTrack: document.getElementById('testimonials-track'),
  testimonialsDots: document.querySelectorAll('.testimonial-dot'),
  
  // Newsletter
  newsletterForm: document.getElementById('newsletter-form'),

  // Success Modal
  successOverlay: document.getElementById('success-overlay'),
  btnCloseSuccess: document.getElementById('btn-close-success'),
  successOrderNum: document.getElementById('success-order-num'),

  // Mobile Drawer Navigation
  mobileNavOverlay: document.getElementById('mobile-nav-overlay'),
  mobileNavClose: document.getElementById('mobile-nav-close'),
  btnMobileQuiz: document.getElementById('btn-mobile-quiz')
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedProducts();
  renderBuilderItems();
  updateCartUI();
  setupEventListeners();
  setupScrollObserver();
});

// --- SCROLL INTERSECTION OBSERVER ---
function setupScrollObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// --- HEADER SCROLL ACTION ---
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    elements.header.classList.add('scrolled');
  } else {
    elements.header.classList.remove('scrolled');
  }
});

// --- TOAST NOTIFICATIONS ---
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-message">${message}</span>
    <span class="toast-close">&times;</span>
  `;
  container.appendChild(toast);

  // Close event
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 400);
  });

  // Auto remove
  setTimeout(() => {
    if (toast.parentNode) {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 400);
    }
  }, 4000);
}

// --- RENDER FUNCTIONS ---
function renderFeaturedProducts() {
  elements.productsGrid.innerHTML = PRODUCTS.map(product => `
    <div class="product-card reveal">
      <div class="product-img-wrapper" onclick="openQuickView('${product.id}')">
        <span class="product-badge">Curated Set</span>
        <img src="${product.image}" alt="${product.name}">
        <div class="product-actions" onclick="event.stopPropagation()">
          <button class="action-icon-btn" onclick="openQuickView('${product.id}')" aria-label="Quick View">
            🔍
          </button>
          <button class="action-icon-btn" onclick="addProductToCart('${product.id}')" aria-label="Add to cart">
            👜
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title" onclick="openQuickView('${product.id}')">${product.name}</h3>
        <div class="product-rating">
          ${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}
        </div>
        <div class="product-footer">
          <span class="product-price">₹${product.price.toFixed(2)}</span>
          <button class="btn-add-cart-simple" onclick="addProductToCart('${product.id}')">
            + Add to bag
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderBuilderItems() {
  elements.builderItemsGrid.innerHTML = BUILDER_ITEMS.map(item => `
    <div class="builder-item-card" data-id="${item.id}" data-price="${item.price}" data-name="${item.name}">
      <img src="${item.image}" alt="${item.name}">
      <div class="builder-item-info">
        <h4 class="builder-item-name">${item.name}</h4>
        <span class="builder-item-price">+₹${item.price.toFixed(2)}</span>
      </div>
      <div class="builder-item-checkbox"></div>
    </div>
  `).join('');

  // Setup click triggers for build cards
  document.querySelectorAll('.builder-item-card').forEach(card => {
    card.addEventListener('click', () => {
      const itemId = card.dataset.id;
      const itemName = card.dataset.name;
      const itemPrice = parseFloat(card.dataset.price);
      
      const itemIndex = builderState.items.findIndex(i => i.id === itemId);
      
      if (itemIndex > -1) {
        // Remove item
        builderState.items.splice(itemIndex, 1);
        card.classList.remove('selected');
      } else {
        // Add item if under limit
        if (builderState.items.length >= 6) {
          showToast("Maximum of 6 items inside the custom box.");
          return;
        }
        builderState.items.push({ id: itemId, name: itemName, price: itemPrice });
        card.classList.add('selected');
      }
      
      updateBuilderVisualizer();
    });
  });
}

// --- CART STATE ACTIONS ---
function addProductToCart(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  
  const existingIndex = cart.findIndex(item => item.id === productId && !item.isCustom);
  
  if (existingIndex > -1) {
    cart[existingIndex].qty += 1;
  } else {
    cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.image,
      desc: prod.category,
      qty: 1,
      isCustom: false
    });
  }
  
  saveCartAndRefresh();
  showToast(`Added "${prod.name}" to your gift bag.`);
  openCartDrawer();
}

function addCustomBoxToCart() {
  const itemsList = builderState.items.map(i => i.name).join(', ');
  const customBoxItem = {
    id: 'custom-' + Date.now(),
    name: 'Bespoke Custom Box',
    price: calculateBuilderSubtotal(),
    image: 'assets/packaging.png',
    desc: `${builderState.box.name} with ${builderState.filling.name}. Items: [${itemsList}]. Card: ${builderState.card.name}.`,
    qty: 1,
    isCustom: true,
    details: { ...builderState }
  };
  
  cart.push(customBoxItem);
  saveCartAndRefresh();
  showToast("Custom box added to your gift bag!");
  openCartDrawer();
  
  // Reset builder state
  resetBuilder();
}

function updateCartQty(index, change) {
  if (cart[index]) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCartAndRefresh();
  }
}

function removeCartItem(index) {
  if (cart[index]) {
    showToast(`Removed "${cart[index].name}" from gift bag.`);
    cart.splice(index, 1);
    saveCartAndRefresh();
  }
}

function saveCartAndRefresh() {
  localStorage.setItem('auragifts_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  // Update badge counter
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  elements.cartCounter.textContent = totalCount;
  
  if (cart.length === 0) {
    elements.cartEmptyMsg.style.display = 'flex';
    elements.cartItemsList.innerHTML = '';
    elements.cartTotalPrice.textContent = '₹0.00';
  } else {
    elements.cartEmptyMsg.style.display = 'none';
    elements.cartItemsList.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <p class="cart-item-desc">${item.desc}</p>
          <div class="cart-item-actions">
            <span class="cart-item-price">₹${(item.price * item.qty).toFixed(2)}</span>
            <div class="cart-item-qty">
              <button onclick="updateCartQty(${idx}, -1)" aria-label="Decrease">&minus;</button>
              <span>${item.qty}</span>
              <button onclick="updateCartQty(${idx}, 1)" aria-label="Increase">+</button>
            </div>
            <button class="btn-remove-item" onclick="removeCartItem(${idx})">Delete</button>
          </div>
        </div>
      </div>
    `).join('');
    
    const totalSub = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    elements.cartTotalPrice.textContent = `₹${totalSub.toFixed(2)}`;
  }
}

// --- BUILDER LOGIC ---
function calculateBuilderSubtotal() {
  const boxCost = builderState.box.price;
  const fillingCost = builderState.filling.price;
  const cardCost = builderState.card.price;
  const itemsCost = builderState.items.reduce((sum, i) => sum + i.price, 0);
  return boxCost + fillingCost + cardCost + itemsCost;
}

function updateBuilderVisualizer() {
  // Update price
  const sub = calculateBuilderSubtotal();
  elements.builderSubtotal.textContent = `₹${sub.toFixed(2)}`;
  
  // Update 3D box model appearance
  elements.box3D.className = 'box-3d-model';
  if (builderState.box.style === 'gold') elements.box3D.classList.add('luxe-gold');
  if (builderState.box.style === 'black') elements.box3D.classList.add('midnight-black');
  
  // Lid status: step 4 adds lid representation
  if (builderState.step === 4) {
    elements.box3D.classList.add('lid-on');
    // Rotate box slightly on final step
    elements.box3D.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1.05)';
  } else {
    elements.box3D.classList.remove('lid-on');
    elements.box3D.style.transform = 'rotateX(20deg) rotateY(-20deg)';
  }

  // Update filling
  elements.boxFilling.className = 'box-filling-inside';
  if (builderState.filling.style === 'wood') elements.boxFilling.classList.add('wood-wool');
  if (builderState.filling.style === 'shred') elements.boxFilling.classList.add('colored-shred');
  if (builderState.filling.style === 'velvet') elements.boxFilling.classList.add('velvet-cushion');

  // Update items icons inside the box visualizer
  elements.boxItemsContainer.innerHTML = builderState.items.map(item => {
    // find matching image
    const fullItem = BUILDER_ITEMS.find(bi => bi.id === item.id);
    return `<div class="box-mini-item" style="background-image: url('${fullItem.image}')"></div>`;
  }).join('');

  // Enable/disable add to cart button based on items count (requires 2-6 items)
  if (builderState.items.length >= 2) {
    elements.btnAddCustomBox.disabled = false;
  } else {
    elements.btnAddCustomBox.disabled = true;
  }
}

function navigateBuilderStep(dir) {
  const newStep = builderState.step + dir;
  if (newStep < 1 || newStep > 4) return;
  
  // Hide current content
  elements.builderSteps[builderState.step - 1].classList.remove('active');
  elements.builderNodes[builderState.step - 1].classList.remove('active');
  if (dir > 0) {
    elements.builderNodes[builderState.step - 1].classList.add('completed');
  } else {
    elements.builderNodes[newStep - 1].classList.remove('completed');
  }

  // Set new step
  builderState.step = newStep;
  
  // Show new content
  elements.builderSteps[builderState.step - 1].classList.add('active');
  elements.builderNodes[builderState.step - 1].classList.add('active');
  
  // Update status labels
  const stepLabels = ["Select Box Style", "Interior Presentation", "Pack Artisanal Items", "Select Greeting Card"];
  elements.boxLabel.textContent = builderState.box.name;
  elements.builderStepStatus.textContent = `${stepLabels[builderState.step - 1]} (Step ${builderState.step} of 4)`;

  // Button disabled updates
  elements.btnBuilderPrev.disabled = (builderState.step === 1);
  if (builderState.step === 4) {
    elements.btnBuilderNext.textContent = "Finish Custom Box";
  } else {
    elements.btnBuilderNext.textContent = "Continue";
  }

  updateBuilderVisualizer();
}

function resetBuilder() {
  builderState = {
    step: 1,
    box: { style: 'kraft', name: 'Classic Kraft Box', price: 15.00 },
    filling: { style: 'wood', name: 'Natural Wood Wool', price: 2.00 },
    items: [],
    card: { style: 'thanks', name: 'Thank You Greeting Card', price: 0.00, message: '' }
  };
  
  // Reset active classes
  elements.builderSteps.forEach((s, idx) => {
    s.classList.toggle('active', idx === 0);
  });
  elements.builderNodes.forEach((n, idx) => {
    n.classList.toggle('active', idx === 0);
    n.classList.remove('completed');
  });
  
  // Uncheck items grid UI
  document.querySelectorAll('.builder-item-card').forEach(card => card.classList.remove('selected'));
  
  elements.btnBuilderPrev.disabled = true;
  elements.btnBuilderNext.textContent = "Continue";
  elements.builderCardMsg.value = '';
  
  elements.boxLabel.textContent = builderState.box.name;
  elements.builderStepStatus.textContent = "Select Box Style (Step 1 of 4)";
  
  updateBuilderVisualizer();
}

// --- INTERACTIVE GIFT FINDER QUIZ ---
function openQuizModal(prefillValues = null) {
  currentQuizStep = 1;
  quizAnswers = { recipient: 'anyone', occasion: 'any', vibe: 'any' };
  
  if (prefillValues) {
    quizAnswers = { ...quizAnswers, ...prefillValues };
  }

  // Pre-select cards in DOM
  elements.quizAnswerCards.forEach(card => {
    const key = card.dataset.quizKey;
    const val = card.dataset.quizValue;
    card.classList.toggle('selected', quizAnswers[key] === val);
  });
  
  showQuizStep();
  elements.quizOverlay.classList.add('active');
}

function closeQuizModal() {
  elements.quizOverlay.classList.remove('active');
}

function showQuizStep() {
  elements.quizSteps.forEach((step, idx) => {
    step.classList.toggle('active', idx === (currentQuizStep - 1));
  });
  
  // Update progress bar
  const progress = ((currentQuizStep - 1) / 3) * 100;
  elements.quizProgressBar.style.width = `${progress}%`;
  
  elements.btnQuizPrev.disabled = (currentQuizStep === 1);
  
  if (currentQuizStep === 4) {
    elements.btnQuizNext.textContent = "Start Over";
    renderQuizResults();
  } else {
    elements.btnQuizNext.textContent = "Continue";
  }
}

function renderQuizResults() {
  // Filter products based on answers
  // If answers vibe is 'any', match anything. If recipient is 'anyone', match anything.
  const filtered = PRODUCTS.filter(prod => {
    const recipientMatch = (quizAnswers.recipient === 'anyone' || prod.tagRecipient === quizAnswers.recipient || prod.tagRecipient === 'anyone');
    const occasionMatch = (quizAnswers.occasion === 'any' || prod.tagOccasion === quizAnswers.occasion || prod.tagOccasion === 'any');
    const vibeMatch = (quizAnswers.vibe === 'any' || prod.tagVibe === quizAnswers.vibe || prod.tagVibe === 'any');
    return recipientMatch && vibeMatch; // Occasion can be extra loose
  });

  if (filtered.length === 0) {
    elements.quizResultsGrid.innerHTML = `
      <div style="grid-column: span 2; padding: 2rem 0; color: var(--text-muted);">
        No exact matches found for this specific combo, but our standard packages match beautifully!
      </div>
    `;
    return;
  }

  elements.quizResultsGrid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-img-wrapper" onclick="openQuickView('${product.id}'); closeQuizModal();">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info" style="padding: 1rem;">
        <span class="product-category" style="font-size: 0.7rem;">${product.category}</span>
        <h4 style="font-size: 1rem; margin: 0.25rem 0;" class="product-title" onclick="openQuickView('${product.id}'); closeQuizModal();">${product.name}</h4>
        <span class="product-price" style="font-size: 1.1rem; display: block; margin-bottom: 0.75rem;">₹${product.price.toFixed(2)}</span>
        <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.8rem; width: 100%; border-radius: 4px;" onclick="addProductToCart('${product.id}')">
          Add To Bag
        </button>
      </div>
    </div>
  `).join('');
}

function handleQuizNext() {
  if (currentQuizStep === 4) {
    // Reset quiz
    currentQuizStep = 1;
    showQuizStep();
    return;
  }
  
  // Make sure current step has selection
  const currentStepElement = elements.quizSteps[currentQuizStep - 1];
  const activeKey = currentStepElement.querySelector('.quiz-answer-card').dataset.quizKey;
  
  if (!quizAnswers[activeKey]) {
    // select first card automatically if user just clicks next
    const firstCard = currentStepElement.querySelector('.quiz-answer-card');
    quizAnswers[activeKey] = firstCard.dataset.quizValue;
    firstCard.classList.add('selected');
  }
  
  currentQuizStep++;
  showQuizStep();
}

function handleQuizPrev() {
  if (currentQuizStep > 1) {
    currentQuizStep--;
    showQuizStep();
  }
}

// --- QUICK VIEW MODAL ---
function openQuickView(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  
  elements.qvImg.src = prod.image;
  elements.qvImg.alt = prod.name;
  elements.qvCategory.textContent = prod.category;
  elements.qvTitle.textContent = prod.name;
  elements.qvPrice.textContent = `₹${prod.price.toFixed(2)}`;
  elements.qvDesc.textContent = prod.description;
  
  // Bind add button
  elements.btnQvAddCart.onclick = () => {
    addProductToCart(prod.id);
    closeQuickView();
  };
  
  elements.qvOverlay.classList.add('active');
}

function closeQuickView() {
  elements.qvOverlay.classList.remove('active');
}

// --- CART DRAWER OVERLAY ---
function openCartDrawer() {
  elements.cartOverlay.classList.add('active');
  elements.cartDrawer.classList.add('active');
}

function closeCartDrawer() {
  elements.cartOverlay.classList.remove('active');
  elements.cartDrawer.classList.remove('active');
}

// --- SUCCESS MODAL OVERLAY ---
function openSuccessModal() {
  const orderNum = 'AG-' + Math.floor(10000 + Math.random() * 90000);
  elements.successOrderNum.textContent = '#' + orderNum;
  elements.successOverlay.classList.add('active');
}

function closeSuccessModal() {
  elements.successOverlay.classList.remove('active');
}

// --- TESTIMONIALS SLIDER ---
let testimonialIndex = 0;
function slideTestimonial(idx) {
  testimonialIndex = idx;
  const slideWidth = elements.testimonialsTrack.querySelector('.testimonial-slide').clientWidth;
  const gap = 40; // matches stylesheet flex gap (2.5rem = 40px)
  
  elements.testimonialsTrack.style.transform = `translateX(-${idx * (slideWidth + gap)}px)`;
  
  elements.testimonialsDots.forEach((dot, dIdx) => {
    dot.classList.toggle('active', dIdx === idx);
  });
}

// --- EVENTS BINDING ---
function setupEventListeners() {
  // --- CUSTOM DROPDOWN ACTIONS ---
  const setupCustomDropdown = (dropdownEl) => {
    const trigger = dropdownEl.querySelector('.dropdown-trigger');
    const options = dropdownEl.querySelectorAll('.dropdown-option');
    const selectedText = dropdownEl.querySelector('.selected-value');

    // Toggle dropdown visibility
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      // Close all other dropdowns
      document.querySelectorAll('.custom-dropdown').forEach(d => {
        if (d !== dropdownEl) d.classList.remove('active');
      });
      dropdownEl.classList.toggle('active');
    });

    // Option selection
    options.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Update selected state in DOM
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        
        // Update trigger value
        const val = opt.dataset.value;
        const text = opt.textContent;
        selectedText.textContent = text;
        selectedText.dataset.value = val;
        
        // Close dropdown
        dropdownEl.classList.remove('active');
      });
    });
  };

  // Bind all custom dropdowns
  document.querySelectorAll('.custom-dropdown').forEach(dropdown => {
    setupCustomDropdown(dropdown);
  });

  // Close all custom dropdowns when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.custom-dropdown').forEach(d => d.classList.remove('active'));
  });

  // Mobile nav toggler drawer open
  elements.mobileToggle.addEventListener('click', () => {
    elements.mobileNavOverlay.classList.add('active');
  });

  // Mobile nav drawer close
  elements.mobileNavClose.addEventListener('click', () => {
    elements.mobileNavOverlay.classList.remove('active');
  });
  elements.mobileNavOverlay.addEventListener('click', (e) => {
    if (e.target === elements.mobileNavOverlay) {
      elements.mobileNavOverlay.classList.remove('active');
    }
  });

  // Close mobile drawer on navigation link click
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      elements.mobileNavOverlay.classList.remove('active');
    });
  });

  // Mobile drawer quiz trigger
  elements.btnMobileQuiz.addEventListener('click', () => {
    elements.mobileNavOverlay.classList.remove('active');
    openQuizModal();
  });

  // Cart Drawer open/close
  elements.btnOpenCart.addEventListener('click', openCartDrawer);
  elements.btnCloseCart.addEventListener('click', closeCartDrawer);
  elements.cartOverlay.addEventListener('click', closeCartDrawer);

  // Quick View Close
  elements.btnCloseQv.addEventListener('click', closeQuickView);
  elements.qvOverlay.addEventListener('click', (e) => {
    if (e.target === elements.qvOverlay) closeQuickView();
  });

  // Quiz Modal open/close
  elements.btnOpenQuiz.addEventListener('click', () => openQuizModal());
  document.querySelectorAll('#btn-close-quiz').forEach(btn => {
    btn.addEventListener('click', closeQuizModal);
  });
  elements.quizOverlay.addEventListener('click', (e) => {
    if (e.target === elements.quizOverlay) closeQuizModal();
  });

  // Quiz Answer Select
  elements.quizAnswerCards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.quizKey;
      const val = card.dataset.quizValue;
      
      // Toggle active design in current step only
      card.parentNode.querySelectorAll('.quiz-answer-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      quizAnswers[key] = val;
    });
  });

  // Quiz navigation buttons
  elements.btnQuizNext.addEventListener('click', handleQuizNext);
  elements.btnQuizPrev.addEventListener('click', handleQuizPrev);

  // Hero Quick Finder arrow button link
  elements.btnQuickFind.addEventListener('click', () => {
    const prefill = {
      recipient: elements.dropdownRecipient.querySelector('.selected-value').dataset.value,
      occasion: elements.dropdownOccasion.querySelector('.selected-value').dataset.value,
      vibe: elements.dropdownVibe.querySelector('.selected-value').dataset.value
    };
    openQuizModal(prefill);
    
    // Auto jump to step 4 (results page) instantly with these values
    currentQuizStep = 4;
    showQuizStep();
  });

  // Gift Builder Step 1 and 2 option clicks
  document.querySelectorAll('.step-content .option-select-card').forEach(card => {
    card.addEventListener('click', () => {
      const parentStep = card.closest('.step-content');
      parentStep.querySelectorAll('.option-select-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');

      const styleVal = card.dataset.value;
      const nameVal = card.dataset.name;
      const priceVal = parseFloat(card.dataset.price);

      if (parentStep.id === 'builder-step-1') {
        builderState.box = { style: styleVal, name: nameVal, price: priceVal };
        // Trigger a tiny animation wiggle of the box on selection
        elements.box3D.style.transform = 'rotateX(20deg) rotateY(-20deg) scale(1.08)';
        setTimeout(() => elements.box3D.style.transform = 'rotateX(20deg) rotateY(-20deg)', 200);
      } else if (parentStep.id === 'builder-step-2') {
        builderState.filling = { style: styleVal, name: nameVal, price: priceVal };
      } else if (parentStep.id === 'builder-step-4') {
        builderState.card = { style: styleVal, name: nameVal, price: priceVal, message: elements.builderCardMsg.value };
      }

      updateBuilderVisualizer();
    });
  });

  // Textarea input sync for card message
  elements.builderCardMsg.addEventListener('input', () => {
    builderState.card.message = elements.builderCardMsg.value;
  });

  // Builder step buttons
  elements.btnBuilderNext.addEventListener('click', () => {
    if (builderState.step === 4) {
      addCustomBoxToCart();
    } else {
      navigateBuilderStep(1);
    }
  });
  elements.btnBuilderPrev.addEventListener('click', () => {
    navigateBuilderStep(-1);
  });
  elements.btnAddCustomBox.addEventListener('click', addCustomBoxToCart);

  // Testimonials Dot clicks
  elements.testimonialsDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.index);
      slideTestimonial(idx);
    });
  });

  // Newsletter Form Submit
  elements.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = elements.newsletterForm.querySelector('input').value;
    showToast(`Thank you! ${email} has been subscribed to our mailing list.`);
    elements.newsletterForm.reset();
  });

  // Checkout Simulator click
  elements.btnCheckout.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    // Simulated modal confirmation alert
    showToast("Simulating secure checkout server connection...");
    setTimeout(() => {
      cart = [];
      saveCartAndRefresh();
      closeCartDrawer();
      openSuccessModal();
    }, 1500);
  });

  // Success Modal close
  elements.btnCloseSuccess.addEventListener('click', closeSuccessModal);
  elements.successOverlay.addEventListener('click', (e) => {
    if (e.target === elements.successOverlay) closeSuccessModal();
  });
}
