/**
 * ============================================================
 *  SENKAI — Boutique E-Commerce (Logique Applicative)
 *  app.js
 *  ============================================================
 */

'use strict';

// ─── 1. BASE DE DONNÉES DE MANGAS (SIMULÉE) ───
const MANGAS = [
  {
    id: 'op-110',
    title: 'One Piece — Tome 110',
    series: 'One Piece',
    author: 'Eiichiro Oda',
    publisher: 'Glénat',
    price: 6.99,
    discountPrice: null,
    genre: 'Shōnen',
    stock: 12,
    badge: 'Bestseller',
    coverBg: 'linear-gradient(135deg, #1a0a0a 0%, #3a0a0f 50%, #1a0a1a 100%)',
    coverLetter: 'OP',
    synopsis: "L'équipage du Chapeau de Paille fait face à une situation désespérée sur l'île d'Egghead. Les forces de la Marine et du CP0 encerclent le laboratoire du Dr. Vegapunk. C'est alors qu'une révélation bouleversante sur le Siècle Oublié s'apprête à être diffusée dans le monde entier...",
    pages: 208,
    releaseDate: '2026-07-02'
  },
  {
    id: 'db-collector',
    title: 'Dragon Ball Collector — Vol. 1',
    series: 'Dragon Ball',
    author: 'Akira Toriyama',
    publisher: 'Glénat',
    price: 14.95,
    discountPrice: 12.50,
    genre: 'Shōnen',
    stock: 5,
    badge: 'Promotion',
    coverBg: 'linear-gradient(135deg, #b85007 0%, #e88c30 50%, #7c3000 100%)',
    coverLetter: 'DB',
    synopsis: "Redécouvrez les origines légendaires du manga le plus influent de tous les temps dans cette édition prestige grand format. Son Goku, un jeune garçon doté d'une queue de singe et d'une force surhumaine, fait la rencontre de Bulma. Ensemble, ils partent à la recherche des sept boules de cristal...",
    pages: 360,
    releaseDate: '2025-11-15'
  },
  {
    id: 'brsk-01',
    title: 'Berserk — Tome 1',
    series: 'Berserk',
    author: 'Kentaro Miura',
    publisher: 'Glénat Seinen',
    price: 8.75,
    discountPrice: null,
    genre: 'Seinen',
    stock: 8,
    badge: 'Chef-d\'œuvre',
    coverBg: 'linear-gradient(135deg, #09090b 0%, #202024 50%, #030303 100%)',
    coverLetter: 'BK',
    synopsis: "Guts, le Guerrier Noir, parcourt un monde médiéval-fantastique apocalyptique, traquant sans relâche les Apôtres, des monstres nés d'un pacte démoniaque. Armé de sa gigantesque épée, la Dragon Slayer, et animé par une rage inextinguible, il cherche à se venger de son ancien compagnon d'armes, Griffith...",
    pages: 224,
    releaseDate: '2004-10-06'
  },
  {
    id: 'ds-box',
    title: 'Coffret Intégrale Demon Slayer',
    series: 'Demon Slayer',
    author: 'Koyoharu Gotouge',
    publisher: 'Panini Manga',
    price: 159.99,
    discountPrice: 139.99,
    genre: 'Shōnen',
    stock: 2,
    badge: 'Collector',
    coverBg: 'linear-gradient(135deg, #072a2e 0%, #0c4d4f 50%, #031414 100%)',
    coverLetter: 'DS',
    synopsis: "L'intégrale de la quête de Tanjirô réunis dans un somptueux coffret de collection. Retrouvez les 23 tomes qui retracent l'histoire de ce jeune marchand de charbon devenu pourfendeur de démons pour sauver sa petite sœur Nezuko, seule survivante du massacre de sa famille, transformée en démon...",
    pages: 4400,
    releaseDate: '2024-11-20'
  },
  {
    id: 'nana-01',
    title: 'Nana — Tome 1',
    series: 'Nana',
    author: 'Ai Yazawa',
    publisher: 'Delcourt',
    price: 7.99,
    discountPrice: null,
    genre: 'Shōjo',
    stock: 15,
    badge: 'Classique',
    coverBg: 'linear-gradient(135deg, #2e0821 0%, #5c1443 50%, #170310 100%)',
    coverLetter: 'NN',
    synopsis: "Deux jeunes filles portant le même prénom, Nana, se rencontrent dans le train pour Tokyo. L'une, Nana Komatsu, est naïve et romantique, à la recherche de son petit ami. L'autre, Nana Osaki, est une chanteuse de punk rock déterminée à faire carrière. Leurs destins vont se lier de façon inattendue...",
    pages: 192,
    releaseDate: '2002-10-02'
  },
  {
    id: 'fma-double-01',
    title: 'Fullmetal Alchemist Double — T.1',
    series: 'Fullmetal Alchemist',
    author: 'Hiromu Arakawa',
    publisher: 'Kurokawa',
    price: 12.00,
    discountPrice: null,
    genre: 'Shōnen',
    stock: 9,
    badge: 'Édition Double',
    coverBg: 'linear-gradient(135deg, #440507 0%, #7a0c10 50%, #200102 100%)',
    coverLetter: 'FA',
    synopsis: "Dans le pays d'Amestris, l'alchimie est une science d'État hautement respectée. Pour avoir tenté de ressusciter leur mère par une transmutation humaine interdite, Edward et Alphonse Elric en ont payé le prix fort. Edward a perdu une jambe et un bras, Alphonse son corps entier. Ils recherchent la légendaire Pierre Philosophale pour retrouver leur intégrité physique...",
    pages: 384,
    releaseDate: '2020-03-12'
  },
  {
    id: 'monster-01',
    title: 'Monster Deluxe — Tome 1',
    series: 'Monster',
    author: 'Naoki Urasawa',
    publisher: 'Kana',
    price: 15.90,
    discountPrice: null,
    genre: 'Seinen',
    stock: 6,
    badge: 'Thriller',
    coverBg: 'linear-gradient(135deg, #1b1612 0%, #302620 50%, #0d0b0a 100%)',
    coverLetter: 'MS',
    synopsis: "Allemagne, 1986. Le brillant neurochirurgien Kenzô Tenma sauve la vie d'un jeune garçon, Johan Liebert, blessé d'une balle dans la tête, au détriment d'un homme politique influent. Quelques années plus tard, Tenma découvre avec horreur que l'enfant qu'il a sauvé est devenu un tueur en série machiavélique et charismatique...",
    pages: 426,
    releaseDate: '2010-11-05'
  },
  {
    id: 'aot-34',
    title: 'L\'Attaque des Titans — Tome 34',
    series: 'L\'Attaque des Titans',
    author: 'Hajime Isayama',
    publisher: 'Pika',
    price: 7.20,
    discountPrice: 6.50,
    genre: 'Shōnen',
    stock: 14,
    badge: 'Fin de Série',
    coverBg: 'linear-gradient(135deg, #2a1b0b 0%, #4a321a 50%, #150c05 100%)',
    coverLetter: 'SNK',
    synopsis: "Le dénouement tragique de la lutte pour la survie de l'humanité. Eren Jäger a déclenché le Grand Terrassement, menaçant de piétiner toute forme de vie en dehors de l'île du Paradis. Ses anciens compagnons d'armes s'unissent dans un ultime effort désespéré pour tenter d'arrêter sa marche destructrice...",
    pages: 256,
    releaseDate: '2021-10-13'
  },
  {
    id: 'jojo-01',
    title: 'Jojo\'s Bizarre Adventure — Phantom Blood T.1',
    series: 'Jojo\'s Bizarre Adventure',
    author: 'Hirohiko Araki',
    publisher: 'Tonkam',
    price: 8.29,
    discountPrice: null,
    genre: 'Shōnen',
    stock: 4,
    badge: 'Culte',
    coverBg: 'linear-gradient(135deg, #092e07 0%, #155710 50%, #031402 100%)',
    coverLetter: 'JJBA',
    synopsis: "Angleterre, fin du XIXe siècle. Le destin réunit Jonathan Joestar, le fils d'un riche aristocrate, et Dio Brando, un jeune opportuniste machiavélique adopté par la famille. Une rivalité implacable s'installe entre eux, exacerbée par un mystérieux masque de pierre aztèque aux pouvoirs occultes...",
    pages: 250,
    releaseDate: '2014-07-02'
  }
];

// ─── 2. ÉTAT GLOBAL DE L'APPLICATION ───
let cart = [];
let filters = {
  search: '',
  genre: 'all',
  maxPrice: 200,
  onlyDiscount: false
};
let sortBy = 'popular';

// Elements du DOM
const elCatalog = document.getElementById('catalog-grid');
const elSearchInput = document.getElementById('search-bar');
const elGenreFilters = document.querySelectorAll('.sk-filter-genre-btn');
const elPriceRange = document.getElementById('filter-price-range');
const elPriceValue = document.getElementById('filter-price-val');
const elOnlyDiscount = document.getElementById('filter-discount-only');
const elSortBy = document.getElementById('catalog-sort');
const elActiveFiltersContainer = document.getElementById('active-filters-list');
const elClearAllFilters = document.getElementById('clear-filters-btn');
const elNavbarCartCount = document.querySelector('.sk-nav__cart-count');
const elCartDrawer = document.getElementById('cart-drawer');
const elCartDrawerClose = document.getElementById('cart-close-btn');
const elCartDrawerOpen = document.getElementById('cart-btn');
const elCartBody = document.getElementById('cart-items-list');
const elCartSubtotal = document.getElementById('cart-subtotal');
const elCartShipping = document.getElementById('cart-shipping');
const elCartTotal = document.getElementById('cart-total');
const elCartFooter = document.getElementById('cart-drawer-footer');
const elCheckoutBtn = document.getElementById('checkout-btn');

// ─── 3. INITIALISATION ───
document.addEventListener('DOMContentLoaded', () => {
  // Charger le panier depuis LocalStorage
  const savedCart = localStorage.getItem('senkai-cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (e) {
      cart = [];
    }
  }

  initEventListeners();
  updateCartUI();
  renderCatalog();
});

// ─── 4. ÉCOUTEURS D'ÉVÉNEMENTS ───
function initEventListeners() {
  // Recherche textuelle
  elSearchInput?.addEventListener('input', (e) => {
    filters.search = e.target.value.trim().toLowerCase();
    renderCatalog();
    updateActiveFiltersUI();
  });

  // Filtre par genre
  elGenreFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      elGenreFilters.forEach(b => b.classList.remove('sk-btn--primary'));
      elGenreFilters.forEach(b => b.classList.add('sk-btn--secondary'));
      btn.classList.remove('sk-btn--secondary');
      btn.classList.add('sk-btn--primary');
      
      filters.genre = btn.getAttribute('data-genre');
      renderCatalog();
      updateActiveFiltersUI();
    });
  });

  // Filtre par prix max
  elPriceRange?.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    filters.maxPrice = val;
    if (elPriceValue) elPriceValue.textContent = `${val.toFixed(2)} €`;
    renderCatalog();
    updateActiveFiltersUI();
  });

  // Filtre promotion
  elOnlyDiscount?.addEventListener('change', (e) => {
    filters.onlyDiscount = e.target.checked;
    renderCatalog();
    updateActiveFiltersUI();
  });

  // Tri
  elSortBy?.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderCatalog();
  });

  // Vider les filtres
  elClearAllFilters?.addEventListener('click', resetAllFilters);

  // Drawer Panier
  elCartDrawerOpen?.addEventListener('click', (e) => {
    e.preventDefault();
    openCartDrawer();
  });

  elCartDrawerClose?.addEventListener('click', closeCartDrawer);

  // Fermer le panier au clic sur l'overlay
  document.addEventListener('click', (e) => {
    if (elCartDrawer && elCartDrawer.classList.contains('sk-cart-drawer--open')) {
      if (!elCartDrawer.contains(e.target) && !elCartDrawerOpen.contains(e.target)) {
        closeCartDrawer();
      }
    }
  });

  // Checkout action
  elCheckoutBtn?.addEventListener('click', openCheckoutModal);
}

// ─── 5. MOTEUR DE RENDU DU CATALOGUE ───
function renderCatalog() {
  if (!elCatalog) return;

  // Filtrer
  let filtered = MANGAS.filter(manga => {
    const matchSearch = manga.title.toLowerCase().includes(filters.search) || 
                        manga.series.toLowerCase().includes(filters.search) || 
                        manga.author.toLowerCase().includes(filters.search);
                        
    const matchGenre = filters.genre === 'all' || manga.genre === filters.genre;
    
    const finalPrice = manga.discountPrice !== null ? manga.discountPrice : manga.price;
    const matchPrice = finalPrice <= filters.maxPrice;
    
    const matchDiscount = !filters.onlyDiscount || manga.discountPrice !== null;
    
    return matchSearch && matchGenre && matchPrice && matchDiscount;
  });

  // Trier
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => {
      const pa = a.discountPrice !== null ? a.discountPrice : a.price;
      const pb = b.discountPrice !== null ? b.discountPrice : b.price;
      return pa - pb;
    });
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => {
      const pa = a.discountPrice !== null ? a.discountPrice : a.price;
      const pb = b.discountPrice !== null ? b.discountPrice : b.price;
      return pb - pa;
    });
  } else if (sortBy === 'new') {
    filtered.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
  } else {
    // par défaut popular/stock
    filtered.sort((a, b) => b.stock - a.stock);
  }

  // Rendu HTML
  if (filtered.length === 0) {
    elCatalog.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-12) 0; color: var(--color-text-tertiary);">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: var(--space-4); opacity: 0.5;">
          <circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/>
        </svg>
        <p class="sk-heading-sm">Aucun manga trouvé</p>
        <p class="sk-body-sm" style="margin-top: var(--space-2);">Modifiez vos filtres ou effectuez une autre recherche.</p>
        <button class="sk-btn sk-btn--secondary sk-btn--sm" style="margin-top: var(--space-4);" onclick="resetAllFilters()">Réinitialiser</button>
      </div>
    `;
    return;
  }

  elCatalog.innerHTML = filtered.map(manga => {
    const finalPrice = manga.discountPrice !== null ? manga.discountPrice : manga.price;
    const isPromo = manga.discountPrice !== null;
    
    return `
      <article class="sk-manga-card sk-animate-fade-in" tabindex="0" role="article" aria-label="${manga.title} — ${finalPrice.toFixed(2)} €">
        <div class="sk-manga-card__cover" onclick="openProductDetail('${manga.id}')" style="cursor: pointer;">
          <div class="sk-manga-card__cover-placeholder" style="background: ${manga.coverBg};">
            <span>${manga.coverLetter}</span>
          </div>
          ${manga.badge ? `<div class="sk-manga-card__badge"><span class="sk-badge ${manga.badge === 'Promotion' ? 'sk-badge--error' : manga.badge === 'Collector' ? 'sk-badge--gold' : 'sk-badge--primary'}">${manga.badge}</span></div>` : ''}
          <div class="sk-manga-card__actions" onclick="event.stopPropagation();">
            <button class="sk-btn sk-btn--primary sk-btn--icon sk-btn--sm" aria-label="Ajouter ${manga.title} au panier" onclick="addToCart('${manga.id}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
            <button class="sk-btn sk-btn--ink sk-btn--icon sk-btn--sm" aria-label="Voir la fiche" onclick="openProductDetail('${manga.id}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            </button>
          </div>
        </div>
        <div class="sk-manga-card__info" onclick="openProductDetail('${manga.id}')" style="cursor: pointer;">
          <p class="sk-manga-card__series">${manga.series}</p>
          <h4 class="sk-manga-card__title">${manga.title}</h4>
          <div class="sk-manga-card__meta">
            <div class="sk-price">
              <span class="sk-price__amount">${finalPrice.toFixed(2)} €</span>
              ${isPromo ? `<span class="sk-price__original">${manga.price.toFixed(2)} €</span>` : ''}
            </div>
            <span class="sk-badge ${manga.stock > 3 ? 'sk-badge--success' : 'sk-badge--warning'}">
              ${manga.stock > 3 ? 'En Stock' : `Reste ${manga.stock}`}
            </span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ─── 6. MISE À JOUR DES FILTRES ACTIFS ───
function updateActiveFiltersUI() {
  if (!elActiveFiltersContainer) return;
  
  let tags = [];

  if (filters.search) {
    tags.push(`<span class="sk-active-filter-tag">"${filters.search}" <button onclick="clearSearchFilter()" aria-label="Supprimer la recherche">×</button></span>`);
  }
  
  if (filters.genre !== 'all') {
    tags.push(`<span class="sk-active-filter-tag">${filters.genre} <button onclick="clearGenreFilter()" aria-label="Supprimer le filtre genre">×</button></span>`);
  }
  
  if (filters.maxPrice < 200) {
    tags.push(`<span class="sk-active-filter-tag">Max ${filters.maxPrice} € <button onclick="clearPriceFilter()" aria-label="Supprimer la limite de prix">×</button></span>`);
  }
  
  if (filters.onlyDiscount) {
    tags.push(`<span class="sk-active-filter-tag">Promotions <button onclick="clearDiscountFilter()" aria-label="Supprimer le filtre promotion">×</button></span>`);
  }

  if (tags.length > 0) {
    elActiveFiltersContainer.innerHTML = tags.join('');
    elClearAllFilters.style.display = 'inline-flex';
  } else {
    elActiveFiltersContainer.innerHTML = '<span class="sk-text-muted" style="font-size: var(--text-sm);">Aucun filtre actif</span>';
    elClearAllFilters.style.display = 'none';
  }
}

// Nettoyage de filtres individuels
window.clearSearchFilter = () => {
  filters.search = '';
  if (elSearchInput) elSearchInput.value = '';
  renderCatalog();
  updateActiveFiltersUI();
};

window.clearGenreFilter = () => {
  filters.genre = 'all';
  elGenreFilters.forEach(btn => {
    btn.classList.remove('sk-btn--primary');
    btn.classList.add('sk-btn--secondary');
  });
  const btnAll = Array.from(elGenreFilters).find(b => b.getAttribute('data-genre') === 'all');
  if (btnAll) {
    btnAll.classList.remove('sk-btn--secondary');
    btnAll.classList.add('sk-btn--primary');
  }
  renderCatalog();
  updateActiveFiltersUI();
};

window.clearPriceFilter = () => {
  filters.maxPrice = 200;
  if (elPriceRange) elPriceRange.value = 200;
  if (elPriceValue) elPriceValue.textContent = '200.00 €';
  renderCatalog();
  updateActiveFiltersUI();
};

window.clearDiscountFilter = () => {
  filters.onlyDiscount = false;
  if (elOnlyDiscount) elOnlyDiscount.checked = false;
  renderCatalog();
  updateActiveFiltersUI();
};

function resetAllFilters() {
  filters = { search: '', genre: 'all', maxPrice: 200, onlyDiscount: false };
  if (elSearchInput) elSearchInput.value = '';
  if (elPriceRange) elPriceRange.value = 200;
  if (elPriceValue) elPriceValue.textContent = '200.00 €';
  if (elOnlyDiscount) elOnlyDiscount.checked = false;
  
  elGenreFilters.forEach(btn => {
    btn.classList.remove('sk-btn--primary');
    btn.classList.add('sk-btn--secondary');
  });
  const btnAll = Array.from(elGenreFilters).find(b => b.getAttribute('data-genre') === 'all');
  if (btnAll) {
    btnAll.classList.remove('sk-btn--secondary');
    btnAll.classList.add('sk-btn--primary');
  }
  
  renderCatalog();
  updateActiveFiltersUI();
}

// ─── 7. GESTION DU PANIER (LOGIQUE ET RENDU) ───
window.addToCart = (id) => {
  const manga = MANGAS.find(m => m.id === id);
  if (!manga) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    if (existing.quantity < manga.stock) {
      existing.quantity++;
    } else {
      showToast('Erreur', 'Stock insuffisant pour ce manga', 'error');
      return;
    }
  } else {
    cart.push({ id: id, quantity: 1 });
  }

  saveCart();
  updateCartUI();
  
  // Animation du badge panier
  if (elNavbarCartCount) {
    elNavbarCartCount.classList.remove('sk-animate-slide-up');
    elNavbarCartCount.offsetHeight; // reflow
    elNavbarCartCount.classList.add('sk-animate-slide-up');
  }

  showToast('Succès', `${manga.title} ajouté au panier !`, 'success');
};

window.removeFromCart = (id) => {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
};

window.updateQuantity = (id, newQty) => {
  const manga = MANGAS.find(m => m.id === id);
  const item = cart.find(i => i.id === id);
  if (!item || !manga) return;

  newQty = parseInt(newQty);
  if (isNaN(newQty) || newQty <= 0) {
    removeFromCart(id);
    return;
  }

  if (newQty <= manga.stock) {
    item.quantity = newQty;
  } else {
    item.quantity = manga.stock;
    showToast('Info', 'Stock maximum atteint', 'warning');
  }

  saveCart();
  updateCartUI();
};

function saveCart() {
  localStorage.setItem('senkai-cart', JSON.stringify(cart));
}

function openCartDrawer() {
  elCartDrawer?.classList.add('sk-cart-drawer--open');
}

function closeCartDrawer() {
  elCartDrawer?.classList.remove('sk-cart-drawer--open');
}

function updateCartUI() {
  // Compter les articles totaux
  const count = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  if (elNavbarCartCount) {
    elNavbarCartCount.textContent = count;
    elNavbarCartCount.style.display = count > 0 ? 'inline-block' : 'none';
  }

  if (!elCartBody) return;

  if (cart.length === 0) {
    elCartBody.innerHTML = `
      <div class="sk-cart-drawer__empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="opacity: 0.3;">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
        </svg>
        <p class="sk-heading-sm">Votre panier est vide</p>
        <p class="sk-body-sm">Découvrez nos collections pour commencer vos achats.</p>
      </div>
    `;
    if (elCartFooter) elCartFooter.style.display = 'none';
    return;
  }

  if (elCartFooter) elCartFooter.style.display = 'flex';

  let subtotal = 0;

  elCartBody.innerHTML = cart.map(cartItem => {
    const manga = MANGAS.find(m => m.id === cartItem.id);
    if (!manga) return '';

    const price = manga.discountPrice !== null ? manga.discountPrice : manga.price;
    const lineTotal = price * cartItem.quantity;
    subtotal += lineTotal;

    return `
      <div class="sk-cart-item">
        <div class="sk-cart-item__cover">
          <div class="sk-cart-item__cover-placeholder" style="background: ${manga.coverBg}; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: var(--text-md); color: rgba(255,255,255,0.7); height: 100%;">
            <span>${manga.coverLetter}</span>
          </div>
        </div>
        <div class="sk-cart-item__details">
          <div>
            <span class="sk-cart-item__series">${manga.series}</span>
            <h5 class="sk-cart-item__title">${manga.title}</h5>
          </div>
          <div class="sk-cart-item__actions">
            <div class="sk-quantity-selector" role="group" aria-label="Quantité de ${manga.title}">
              <button onclick="updateQuantity('${manga.id}', ${cartItem.quantity - 1})" aria-label="Diminuer">-</button>
              <input type="number" value="${cartItem.quantity}" min="1" max="${manga.stock}" onchange="updateQuantity('${manga.id}', this.value)" aria-label="Quantité">
              <button onclick="updateQuantity('${manga.id}', ${cartItem.quantity + 1})" aria-label="Augmenter">+</button>
            </div>
            <div class="sk-flex-col" style="align-items: flex-end;">
              <span class="sk-cart-item__price">${lineTotal.toFixed(2)} €</span>
              <button class="sk-btn sk-btn--ghost sk-btn--sm" style="color: var(--color-error); padding: 0; height: auto;" onclick="removeFromCart('${manga.id}')" aria-label="Retirer du panier">Supprimer</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Frais d'envoi gratuits dès 35€ d'achat
  const shipping = subtotal >= 35 ? 0 : 4.90;
  const total = subtotal + shipping;

  if (elCartSubtotal) elCartSubtotal.textContent = `${subtotal.toFixed(2)} €`;
  if (elCartShipping) elCartShipping.textContent = shipping === 0 ? 'Gratuit' : `${shipping.toFixed(2)} €`;
  if (elCartTotal) elCartTotal.textContent = `${total.toFixed(2)} €`;
}

// ─── 8. MODALE DÉTAILS PRODUIT ───
window.openProductDetail = (id) => {
  const manga = MANGAS.find(m => m.id === id);
  if (!manga) return;

  const price = manga.discountPrice !== null ? manga.discountPrice : manga.price;
  const isPromo = manga.discountPrice !== null;

  // Création modale dans le DOM
  const modalHTML = `
    <div class="sk-modal-backdrop" id="detail-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="sk-modal" style="max-width: 680px;">
        <div class="sk-modal__header">
          <h3 class="sk-modal__title" id="modal-title">${manga.series}</h3>
          <button class="sk-modal__close" onclick="closeProductDetail()" aria-label="Fermer la modale">×</button>
        </div>
        <div class="sk-modal__body">
          <div class="sk-product-detail-layout">
            <div class="sk-product-detail__cover">
              <div style="background: ${manga.coverBg}; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: var(--text-5xl); color: rgba(255,255,255,0.7); height: 100%; aspect-ratio: 2/3;">
                <span>${manga.coverLetter}</span>
              </div>
            </div>
            <div class="sk-flex-col" style="justify-content: space-between; gap: var(--space-4);">
              <div>
                <h4 class="sk-heading-lg" style="margin-bottom: var(--space-2);">${manga.title}</h4>
                <p class="sk-body-sm" style="margin-bottom: var(--space-4);">Par <strong>${manga.author}</strong> | Éditeur : <strong>${manga.publisher}</strong></p>
                <div class="sk-price" style="margin-bottom: var(--space-4);">
                  <span class="sk-price__amount" style="font-size: var(--text-3xl);">${price.toFixed(2)} €</span>
                  ${isPromo ? `<span class="sk-price__original" style="font-size: var(--text-lg);">${manga.price.toFixed(2)} €</span>` : ''}
                </div>
                <p class="sk-body" style="font-size: var(--text-sm); line-height: var(--line-height-relaxed); margin-bottom: var(--space-4);">${manga.synopsis}</p>
              </div>
              
              <div style="background: var(--color-bg-subtle); padding: var(--space-4); border-radius: var(--radius-md); display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-3); font-size: var(--text-xs); color: var(--color-text-secondary);">
                <div>Date de sortie : <strong>${manga.releaseDate}</strong></div>
                <div>Pages : <strong>${manga.pages}</strong></div>
                <div>Genre : <strong>${manga.genre}</strong></div>
                <div>Disponibilité : <strong style="color: ${manga.stock > 0 ? 'var(--color-success)' : 'var(--color-error)'};">${manga.stock > 0 ? 'En stock' : 'Rupture'}</strong></div>
              </div>
            </div>
          </div>
        </div>
        <div class="sk-modal__footer">
          <button class="sk-btn sk-btn--secondary" onclick="closeProductDetail()">Fermer</button>
          <button class="sk-btn sk-btn--primary" onclick="addToCart('${manga.id}'); closeProductDetail();">Ajouter au panier</button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  document.getElementById('detail-modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'detail-modal-backdrop') closeProductDetail();
  });
  
  // Piéger le focus pour l'accessibilité
  trapFocus(document.getElementById('detail-modal-backdrop'));
};

window.closeProductDetail = () => {
  const modal = document.getElementById('detail-modal-backdrop');
  if (modal) {
    modal.remove();
  }
};

// ─── 9. MODALE DE TUNNEL D'ACHAT (CHECKOUT) ───
let checkoutStep = 1;

function openCheckoutModal() {
  closeCartDrawer();
  
  const modalHTML = `
    <div class="sk-modal-backdrop" id="checkout-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
      <div class="sk-modal" style="max-width: 580px;">
        <div class="sk-modal__header">
          <h3 class="sk-modal__title" id="checkout-title">Paiement Sécurisé</h3>
          <button class="sk-modal__close" onclick="closeCheckoutModal()" aria-label="Fermer">×</button>
        </div>
        <div class="sk-modal__body" id="checkout-modal-content">
          <!-- Steps bar -->
          <div class="sk-checkout-steps" aria-label="Étapes de validation de commande">
            <div class="sk-checkout-step sk-checkout-step--active" id="step-node-1">
              <div class="sk-checkout-step__badge">1</div>
              <span class="sk-checkout-step__label">Livraison</span>
            </div>
            <div class="sk-checkout-step" id="step-node-2">
              <div class="sk-checkout-step__badge">2</div>
              <span class="sk-checkout-step__label">Paiement</span>
            </div>
            <div class="sk-checkout-step" id="step-node-3">
              <div class="sk-checkout-step__badge">3</div>
              <span class="sk-checkout-step__label">Confirmation</span>
            </div>
          </div>
          
          <!-- Step 1 Content -->
          <form id="checkout-form" onsubmit="event.preventDefault(); nextCheckoutStep();">
            <div id="step-content-box">
              <div class="sk-flex-col sk-gap-4">
                <div class="sk-form-group">
                  <label class="sk-label-text sk-label-required" for="chk-name">Nom complet</label>
                  <input type="text" id="chk-name" class="sk-input" required placeholder="Goku Son" autocomplete="name">
                </div>
                <div class="sk-form-group">
                  <label class="sk-label-text sk-label-required" for="chk-email">Adresse e-mail</label>
                  <input type="email" id="chk-email" class="sk-input" required placeholder="goku@kinto.kun" autocomplete="email">
                </div>
                <div class="sk-form-group">
                  <label class="sk-label-text sk-label-required" for="chk-address">Adresse postale</label>
                  <input type="text" id="chk-address" class="sk-input" required placeholder="439 Mont Paozu" autocomplete="street-address">
                </div>
                <div class="sk-grid sk-grid-2 sk-gap-4" style="grid-template-columns: 1fr 1fr;">
                  <div class="sk-form-group">
                    <label class="sk-label-text sk-label-required" for="chk-zip">Code postal</label>
                    <input type="text" id="chk-zip" class="sk-input" required placeholder="75000" autocomplete="postal-code">
                  </div>
                  <div class="sk-form-group">
                    <label class="sk-label-text sk-label-required" for="chk-city">Ville</label>
                    <input type="text" id="chk-city" class="sk-input" required placeholder="East City" autocomplete="address-level2">
                  </div>
                </div>
              </div>
            </div>
            
            <div class="sk-modal__footer" style="padding: var(--space-6) 0 0 0; margin-top: var(--space-6);">
              <button type="button" class="sk-btn sk-btn--secondary" onclick="closeCheckoutModal()">Annuler</button>
              <button type="submit" class="sk-btn sk-btn--primary" id="checkout-next-btn">Continuer vers le paiement</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  checkoutStep = 1;
  trapFocus(document.getElementById('checkout-modal-backdrop'));
}

window.closeCheckoutModal = () => {
  const modal = document.getElementById('checkout-modal-backdrop');
  if (modal) modal.remove();
};

window.nextCheckoutStep = () => {
  if (checkoutStep === 1) {
    // Vers Étape 2 (Paiement)
    checkoutStep = 2;
    document.getElementById('step-node-1').classList.remove('sk-checkout-step--active');
    document.getElementById('step-node-1').classList.add('sk-checkout-step--completed');
    document.getElementById('step-node-2').classList.add('sk-checkout-step--active');
    
    const contentBox = document.getElementById('step-content-box');
    if (contentBox) {
      contentBox.innerHTML = `
        <div class="sk-flex-col sk-gap-4">
          <div class="sk-alert sk-alert--info" style="margin-bottom: var(--space-2);">
            <div class="sk-alert__content">
              <p class="sk-alert__title">Version Bêta Démo</p>
              <p class="sk-alert__message">Ceci est une simulation. Aucune transaction réelle ne sera effectuée.</p>
            </div>
          </div>
          <div class="sk-form-group">
            <label class="sk-label-text sk-label-required" for="chk-cardnum">Numéro de carte bancaire</label>
            <input type="text" id="chk-cardnum" class="sk-input" required placeholder="4000 1234 5678 9010" pattern="[0-9\\s]{13,19}">
          </div>
          <div class="sk-grid sk-grid-2 sk-gap-4" style="grid-template-columns: 1fr 1fr;">
            <div class="sk-form-group">
              <label class="sk-label-text sk-label-required" for="chk-carddate">Date d'expiration</label>
              <input type="text" id="chk-carddate" class="sk-input" required placeholder="MM/AA" pattern="(0[1-9]|1[0-2])\\/[0-9]{2}">
            </div>
            <div class="sk-form-group">
              <label class="sk-label-text sk-label-required" for="chk-cardcvc">Code CVC</label>
              <input type="password" id="chk-cardcvc" class="sk-input" required placeholder="123" pattern="[0-9]{3}">
            </div>
          </div>
        </div>
      `;
    }
    
    const nextBtn = document.getElementById('checkout-next-btn');
    if (nextBtn) {
      nextBtn.textContent = 'Valider la commande';
    }
  } else if (checkoutStep === 2) {
    // Vers Étape 3 (Confirmation)
    checkoutStep = 3;
    document.getElementById('step-node-2').classList.remove('sk-checkout-step--active');
    document.getElementById('step-node-2').classList.add('sk-checkout-step--completed');
    document.getElementById('step-node-3').classList.add('sk-checkout-step--active');
    
    // Vider le panier
    cart = [];
    saveCart();
    updateCartUI();

    const form = document.getElementById('checkout-form');
    const modalContent = document.getElementById('checkout-modal-content');
    
    if (modalContent) {
      modalContent.innerHTML = `
        <div class="sk-shonen-impact">
          <div class="sk-shonen-impact__ink-burst" aria-hidden="true"></div>
          <div class="sk-shonen-impact__content">
            <h4 class="sk-shonen-impact__title">
              CHOKUGEKI !
              <span class="sk-shonen-impact__ja">ご注文完了</span>
            </h4>
            <p class="sk-heading-md" style="margin-bottom: var(--space-3);">Commande Validée avec Succès !</p>
            <p class="sk-body-sm" style="color: var(--color-text-secondary); max-width: 380px; margin: 0 auto var(--space-6) auto;">
              Merci pour votre commande sur Senkai. Vos tomes rejoindront bientôt votre bibliothèque. Un email de confirmation vient de vous être envoyé.
            </p>
            <button class="sk-btn sk-btn--primary sk-btn--display sk-btn--xl sk-btn--sharp" onclick="closeCheckoutModal()">
              RETOURNER À LA BOUTIQUE
            </button>
          </div>
        </div>
      `;
    }
  }
};

// ─── 10. NOTIFICATION TOAST SIMULÉE ───
function showToast(title, message, type = 'info') {
  let toastContainer = document.querySelector('.sk-toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'sk-toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `sk-toast sk-alert--${type}`;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <div class="sk-alert__icon" style="color: var(--color-${type === 'info' ? 'info' : type});">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
      </svg>
    </div>
    <div>
      <p class="sk-alert__title" style="font-size: var(--text-sm);">${title}</p>
      <p class="sk-alert__message" style="font-size: var(--text-xs);">${message}</p>
    </div>
  `;

  toastContainer.appendChild(toast);
  
  // Fermeture auto
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(24px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      toast.remove();
      if (toastContainer.childNodes.length === 0) {
        toastContainer.remove();
      }
    }, 300);
  }, 3500);
}

// ─── 11. PIÉGEAGE DU FOCUS (ACCESSIBILITÉ WCAG 2.1.1) ───
function trapFocus(element) {
  if (!element) return;
  const focusableEls = element.querySelectorAll('a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex="0"]');
  const firstFocusable = focusableEls[0];
  const lastFocusable = focusableEls[focusableEls.length - 1];

  firstFocusable?.focus();

  element.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      if (e.shiftKey) { // Shift + Tab
        if (document.activeElement === firstFocusable) {
          lastFocusable.focus();
          e.preventDefault();
        }
      } else { // Tab
        if (document.activeElement === lastFocusable) {
          firstFocusable.focus();
          e.preventDefault();
        }
      }
    }
    if (e.key === 'Escape') {
      if (element.id === 'detail-modal-backdrop') closeProductDetail();
      if (element.id === 'checkout-modal-backdrop') closeCheckoutModal();
    }
  });
}
