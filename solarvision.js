// Solarvision Interactive Script

// Product Database (Localized for solarvision.ng in Nigerian Naira ₦)
const products = [
  {
    id: 'inv-hybrid-5',
    title: '5kW Smart Hybrid Inverter',
    category: 'inverters',
    description: 'Highly efficient pure sine wave hybrid inverter. Ideal for medium residential homes and off-grid builds in Lagos/Abuja.',
    price: 1500000,
    badge: 'Best Seller',
    specs: {
      'Efficiency': '97.6%',
      'Phase': 'Single Phase',
      'Max PV Input': '6500W',
      'Warranty': '5 Years'
    }
  },
  {
    id: 'inv-tri-10',
    title: '10kW Three-Phase Hybrid Inverter',
    category: 'inverters',
    description: 'Commercial-grade pure sine wave hybrid inverter with peak power management and rapid grid switching.',
    price: 2900000,
    badge: 'Pro Series',
    specs: {
      'Efficiency': '98.2%',
      'Phase': 'Three Phase',
      'Max PV Input': '13000W',
      'Warranty': '10 Years'
    }
  },
  {
    id: 'bat-lfp-5',
    title: '5.12kWh LiFePO4 Battery Module',
    category: 'batteries',
    description: 'High capacity lithium iron phosphate battery. Safest chemistry with built-in smart BMS and modular scaling.',
    price: 2200000,
    badge: 'Popular',
    specs: {
      'Chemistry': 'LiFePO4',
      'Voltage': '51.2V',
      'Cycle Life': '6000+ Cycles',
      'BMS': 'Smart Integrated'
    }
  },
  {
    id: 'bat-lfp-10',
    title: '10.24kWh Power Tower Battery',
    category: 'batteries',
    description: 'Complete high-voltage home battery bank. Stackable, sleek, floor-standing unit for complete energy autonomy.',
    price: 4000000,
    badge: 'Premium',
    specs: {
      'Chemistry': 'LiFePO4',
      'Voltage': '102.4V',
      'Cycle Life': '6000+ Cycles',
      'BMS': 'Smart App-Enabled'
    }
  },
  {
    id: 'part-powertank',
    title: '1000W Solarvision Power Tank',
    category: 'parts',
    description: 'Nigeria-made high capacity solar generator. Portable, rugged, ideal for continuous laptop and appliance charging.',
    price: 150000,
    badge: 'Promo',
    specs: {
      'Capacity': '1000W / 1kWh',
      'Outlets': '2x AC 220V, USB-C',
      'Weight': '8.5kg',
      'Solar Charging': 'Up to 200W'
    }
  },
  {
    id: 'part-powerbank',
    title: 'Solarvision Smart Laptop Powerbank',
    category: 'parts',
    description: 'Super-fast charging heavy-duty power bank with multi-voltage outputs for laptops, routers, and phones.',
    price: 110000,
    badge: 'Fast Seller',
    specs: {
      'Capacity': '96,000mAh',
      'DC Output': '12V/15V/19V/24V',
      'USB-PD': '100W Max',
      'Solar Input': 'DC 18V'
    }
  }
];

// Quote Inquiry Basket (Cart)
let quoteBasket = [];

// DOM Loaded Initialization
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFaq();
  renderProducts(products);
  initProductFilters();
  initCalculator();
  initCustomizer();
  initBasket();
  initInquiryForms();
  initCountdownTimer();
});

// Mobile Nav Menu Toggle
function initNavbar() {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }
}

// Render Products Catalog
function renderProducts(productsToRender) {
  const grid = document.getElementById('product-catalog-grid');
  if (!grid) return;

  if (productsToRender.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-light);">No products found matching your search.</div>`;
    return;
  }

  grid.innerHTML = productsToRender.map(product => {
    const specsHTML = Object.entries(product.specs).map(([key, val]) => `
      <div class="product-spec-item">
        ${key}: <span>${val}</span>
      </div>
    `).join('');

    const iconSVG = getCategorySVG(product.category);

    return `
      <div class="product-card" data-category="${product.category}">
        <div class="product-img-placeholder">
          ${iconSVG}
          <span class="product-badge">${product.badge}</span>
        </div>
        <div class="product-info">
          <h3>${product.title}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-specs">
            ${specsHTML}
          </div>
          <div class="product-action">
            <span class="product-price">₦${product.price.toLocaleString()}</span>
            <button class="btn add-to-quote-btn" onclick="addToQuoteBasket('${product.id}')">
              Add to Quote
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Category Specific Icons
function getCategorySVG(category) {
  if (category === 'inverters') {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M6 12h12M10 8l-4 4 4 4M14 16l4-4-4-4" />
      </svg>
    `;
  } else if (category === 'batteries') {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="2" y="7" width="16" height="12" rx="2" />
        <path d="M18 11h2v2h-2z" />
        <path d="M6 11h2M12 11h2" />
      </svg>
    `;
  } else {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    `;
  }
}

// Filter and Search Products
function initProductFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('product-search');

  if (filterButtons.length === 0 && !searchInput) return;

  let activeFilter = 'all';
  let searchTerm = '';

  function applyFilterAndSearch() {
    let filtered = products;
    if (activeFilter !== 'all') {
      filtered = filtered.filter(p => p.category === activeFilter);
    }
    if (searchTerm) {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.description.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    renderProducts(filtered);
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilterAndSearch();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      applyFilterAndSearch();
    });
  }
}

// Interactive Solar & Battery Recommendation Calculator
function initCalculator() {
  const calcBtn = document.getElementById('calc-btn');
  if (!calcBtn) return;

  calcBtn.addEventListener('click', () => {
    const energyInput = parseFloat(document.getElementById('monthly-energy').value) || 0;
    const backupHours = parseFloat(document.getElementById('backup-hours').value) || 4;

    // Appliance checkboxes multiplier
    let applianceLoadW = 0;
    const appliances = document.querySelectorAll('.appliance-checkbox:checked');
    appliances.forEach(chk => {
      applianceLoadW += parseFloat(chk.value);
    });

    // Peak Sun Hours (standard 4.5 hours)
    const peakSunHours = 4.5;

    // Monthly Energy Daily average (kWh/day)
    const dailyKWh = energyInput / 30;

    // 1. Solar Array Size needed to cover monthly bill
    const solarArrayKW = dailyKWh > 0 ? (dailyKWh / peakSunHours / 0.8) : (applianceLoadW * 1.2 / 1000);
    const roundedSolarKW = Math.max(1.5, Math.ceil(solarArrayKW * 10) / 10);
    const panelCount = Math.ceil((roundedSolarKW * 1000) / 450); // Using 450W panels

    // 2. Inverter Recommendation (Needs to support peak concurrent load with 25% safety margin)
    // If no appliances checked, default standard peak logic based on monthly energy or standard baseline
    const peakLoadW = applianceLoadW > 0 ? applianceLoadW : (dailyKWh * 1000 / 24) * 2.5;
    const requiredInverterSizeKW = Math.max(3, Math.ceil((peakLoadW * 1.25) / 1000));

    let recInverter = "5kW Smart Hybrid Inverter";
    if (requiredInverterSizeKW > 5) {
      recInverter = "10kW Three-Phase Hybrid Inverter";
    }

    // 3. Battery Capacity Recommendation
    // Essential load power * backup hours needed
    const criticalLoadW = applianceLoadW > 0 ? (applianceLoadW * 0.6) : 1000; // Assume 60% are essential
    const batteryKWhNeeded = (criticalLoadW * backupHours) / 1000 / 0.8; // 80% DoD safety margin
    const roundedBatteryKWh = Math.max(5.12, Math.ceil(batteryKWhNeeded * 100) / 100);
    const batteryModulesNeeded = Math.max(1, Math.ceil(roundedBatteryKWh / 5.12));

    // Dynamic Display of results
    const invEl = document.getElementById('rec-inverter');
    const batEl = document.getElementById('rec-battery');
    const solEl = document.getElementById('rec-solar');

    if (invEl) invEl.textContent = `${requiredInverterSizeKW}kW`;
    if (batEl) batEl.textContent = `${roundedBatteryKWh} kWh`;
    if (solEl) solEl.textContent = `${roundedSolarKW} kW`;

    // Populate recommendation detail box
    const invModelEl = document.getElementById('rec-inverter-model');
    const batModEl = document.getElementById('rec-battery-modules');
    const panCountEl = document.getElementById('rec-panels-count');

    if (invModelEl) invModelEl.textContent = recInverter;
    if (batModEl) batModEl.textContent = `${batteryModulesNeeded} x 5.12kWh LiFePO4 Module(s)`;
    if (panCountEl) panCountEl.textContent = `${panelCount} x 450W Mono Solar Panels`;

    // Show toast
    showToast("Calculation complete! System recommended.", "success");
  });
}

// Inverter & Battery Customizer Build-your-own
function initCustomizer() {
  const phaseOpts = document.querySelectorAll('[data-custom-group="phase"]');
  const chemOpts = document.querySelectorAll('[data-custom-group="chemistry"]');
  const controllerOpts = document.querySelectorAll('[data-custom-group="controller"]');

  if (phaseOpts.length === 0) return; // Exit if not on page

  let config = {
    phase: 'single',
    chemistry: 'lifepo4',
    controller: 'mppt',
    price: 3700000
  };

  function updateVisualizer() {
    const inverterMockup = document.getElementById('inverter-mockup');
    const batteryMockup = document.getElementById('battery-mockup');

    // Dynamic Class Styling
    if (config.phase === 'single') {
      if (inverterMockup) inverterMockup.className = 'inverter-mockup mockup-blue';
      const phaseSpec = document.getElementById('visual-spec-phase');
      if (phaseSpec) phaseSpec.textContent = 'Single-Phase 230V';
    } else {
      if (inverterMockup) inverterMockup.className = 'inverter-mockup mockup-orange';
      const phaseSpec = document.getElementById('visual-spec-phase');
      if (phaseSpec) phaseSpec.textContent = 'Three-Phase 400V';
    }

    if (config.chemistry === 'lifepo4') {
      if (batteryMockup) batteryMockup.className = 'battery-mockup mockup-green';
      const chemSpec = document.getElementById('visual-spec-chem');
      if (chemSpec) chemSpec.textContent = 'LiFePO4 Lithium (Safest)';
    } else {
      if (batteryMockup) batteryMockup.className = 'battery-mockup mockup-gray';
      const chemSpec = document.getElementById('visual-spec-chem');
      if (chemSpec) chemSpec.textContent = 'LTO Oxide (Super Lifespan)';
    }

    const ctrlSpec = document.getElementById('visual-spec-ctrl');
    if (config.controller === 'mppt') {
      if (ctrlSpec) ctrlSpec.textContent = 'Dual high-speed MPPT';
    } else {
      if (ctrlSpec) ctrlSpec.textContent = 'Premium Quad MPPT Tracker';
    }

    // Cost Calculator (Naira ₦)
    let basePrice = 3700000;
    if (config.phase === 'three') basePrice += 1200000;
    if (config.chemistry === 'lto') basePrice += 1800000;
    if (config.controller === 'quad-mppt') basePrice += 600000;

    config.price = basePrice;
    const priceDisplay = document.getElementById('custom-price-display');
    if (priceDisplay) priceDisplay.textContent = `₦${config.price.toLocaleString()}`;
  }

  // Phase toggle click handlers
  phaseOpts.forEach(opt => {
    opt.addEventListener('click', () => {
      phaseOpts.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      config.phase = opt.dataset.value;
      updateVisualizer();
    });
  });

  // Chemistry toggle click handlers
  chemOpts.forEach(opt => {
    opt.addEventListener('click', () => {
      chemOpts.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      config.chemistry = opt.dataset.value;
      updateVisualizer();
    });
  });

  // Controller toggle click handlers
  controllerOpts.forEach(opt => {
    opt.addEventListener('click', () => {
      controllerOpts.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      config.controller = opt.dataset.value;
      updateVisualizer();
    });
  });

  // Handle Customize Cart addition
  const customizeCartBtn = document.getElementById('add-custom-to-quote');
  if (customizeCartBtn) {
    customizeCartBtn.addEventListener('click', () => {
      const customItem = {
        id: `custom-sys-${Date.now()}`,
        title: `Custom Solar Station (${config.phase === 'single' ? '1-Ph' : '3-Ph'})`,
        category: 'custom',
        price: config.price,
        description: `Custom build containing: ${config.phase === 'single' ? 'Single' : 'Three'} Phase, ${config.chemistry.toUpperCase()} chemistry batteries, and ${config.controller.toUpperCase()} charger.`,
        specs: {}
      };

      quoteBasket.push(customItem);
      updateBasketUI();
      openBasket();
      showToast("Custom Power system added to inquiry basket!", "success");
    });
  }

  // Initial render of visual specs
  updateVisualizer();
}

// Basket UI & Quote Handler
function initBasket() {
  const cartIconBtn = document.getElementById('cart-icon-btn');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const quoteDrawer = document.getElementById('quote-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');

  if (cartIconBtn && quoteDrawer && drawerBackdrop) {
    cartIconBtn.addEventListener('click', openBasket);
    drawerCloseBtn.addEventListener('click', closeBasket);
    drawerBackdrop.addEventListener('click', closeBasket);
  }
}

function openBasket() {
  const drawer = document.getElementById('quote-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (drawer) drawer.classList.add('open');
  if (backdrop) backdrop.classList.add('open');
}

function closeBasket() {
  const drawer = document.getElementById('quote-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (drawer) drawer.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
}

// Global functions for Basket modification
window.addToQuoteBasket = function(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  // Add duplicates if clicked again
  quoteBasket.push({...prod, id: `${prod.id}-${Date.now()}`}); // unique temporary ID
  updateBasketUI();
  openBasket();
  showToast(`${prod.title} added to quote requests.`, "success");
};

window.removeFromBasket = function(tempId) {
  quoteBasket = quoteBasket.filter(item => item.id !== tempId);
  updateBasketUI();
  showToast("Item removed from quote.", "info");
};

function updateBasketUI() {
  const badge = document.getElementById('cart-badge');
  const drawerItems = document.getElementById('drawer-items');
  const drawerFooter = document.getElementById('drawer-footer');

  if (badge) badge.textContent = quoteBasket.length;

  if (!drawerItems) return;

  if (quoteBasket.length === 0) {
    drawerItems.innerHTML = `
      <div class="drawer-empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>
        </svg>
        <p>Your inquiry cart is empty. Explore catalog to add inverters, batteries or components.</p>
      </div>
    `;
    if (drawerFooter) drawerFooter.style.display = 'none';
  } else {
    drawerItems.innerHTML = quoteBasket.map(item => `
      <div class="cart-item">
        <div class="cart-item-details">
          <h4>${item.title}</h4>
          <p>₦${item.price.toLocaleString()} - Category: ${item.category.toUpperCase()}</p>
        </div>
        <button class="cart-item-remove-btn" onclick="removeFromBasket('${item.id}')">Remove</button>
      </div>
    `).join('');

    const estTotal = quoteBasket.reduce((sum, item) => sum + item.price, 0);
    const estTotalEl = document.getElementById('est-total');
    if (estTotalEl) estTotalEl.textContent = `₦${estTotal.toLocaleString()}`;
    if (drawerFooter) drawerFooter.style.display = 'block';
  }
}

// Inquiry Form Handling & Success Modals
function initInquiryForms() {
  const inquiryForm = document.getElementById('direct-inquiry-form');
  const checkoutBtn = document.getElementById('quote-checkout-btn');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // Submit main inquiry form
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userName = document.getElementById('inquiry-name').value;
      showSuccessModal(`Thank you, ${userName}! Your customized solar inquiry has been received. Our professional Solarvision engineer will review your specs and email your tailored solar proposal within 24 hours.`);
      inquiryForm.reset();
    });
  }

  // Process Inquiry cart submission
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const itemsCount = quoteBasket.length;
      if (itemsCount === 0) return;

      closeBasket();
      quoteBasket = [];
      updateBasketUI();

      showSuccessModal(`Quote Request submitted successfully! Your custom catalog selections (${itemsCount} item(s)) have been compiled. A Solarvision representative will contact you with bulk-discounted pricing within 24 hours.`);
    });
  }

  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('open');
    });
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('open');
      }
    });
  }
}

function showSuccessModal(message) {
  const modalText = document.getElementById('modal-message');
  const modalOverlay = document.getElementById('modal-overlay');

  if (modalText && modalOverlay) {
    modalText.textContent = message;
    modalOverlay.classList.add('open');
  }
}

// FAQ Section Collapsible / Accordion
function initFaq() {
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.parentElement;
      const isActive = parent.classList.contains('active');

      // Close all first (Accordion style)
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      if (!isActive) {
        parent.classList.add('active');
      }
    });
  });
}

// Urgency Countdown Timer (Sets standard lock time: 3 days, 4 hours, 12 mins from current view)
function initCountdownTimer() {
  const daysEl = document.getElementById('timer-days');
  const hoursEl = document.getElementById('timer-hours');
  const minsEl = document.getElementById('timer-mins');
  const secsEl = document.getElementById('timer-secs');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // Set the end target dynamically to exactly 3 days in the future for static demo persistence
  const targetTime = Date.now() + (3 * 24 * 60 * 60 * 1000) + (4 * 60 * 60 * 1000);

  function updateTimer() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      clearInterval(timerInterval);
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (24 * 60 * 60 * 1000));
    const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const mins = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
    const secs = Math.floor((diff % (60 * 1000)) / 1000);

    daysEl.textContent = days.toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minsEl.textContent = mins.toString().padStart(2, '0');
    secsEl.textContent = secs.toString().padStart(2, '0');
  }

  updateTimer();
  const timerInterval = setInterval(updateTimer, 1000);
}

// Utility function to trigger beautiful floating screen notifications (Toasts)
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Remove toast after 3.5s
  setTimeout(() => {
    toast.style.animation = 'slideInLeft 0.3s ease reverse';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}
