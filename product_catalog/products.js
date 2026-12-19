const products = [{
    name: 'Samsung Galaxy A15',
    category: 'Electronics',
    price: 12500,
    shop: 'Addis Market',
    image: 'phone_samsung'
  },
  {
    name: 'iPhone 16',
    category: 'Electronics',
    price: 58000,
    shop: 'Ethio Store',
    image: 'phone_iphone'
  },
  {
    name: 'HP Laptop 15',
    category: 'Electronics',
    price: 32000,
    shop: 'Addis Market',
    image: 'laptop_hp'
  },
  {
    name: 'Wireless Earbuds',
    category: 'Electronics',
    price: 4500,
    shop: 'Smart Shop',
    image: 'earbuds_white'
  },
  {
    name: 'Smart Watch',
    category: 'Electronics',
    price: 8900,
    shop: 'Smart Shop',
    image: 'smartwatch'
  },
  {
    name: 'Modern Sofa',
    category: 'Home & Living',
    price: 24999,
    shop: 'Home Hub',
    image: 'sofa_modern'
  },
  {
    name: 'Ergonomic Office Chair',
    category: 'Home & Living',
    price: 7500,
    shop: 'Home Hub',
    image: 'chair_ergonomic'
  },
  {
    name: 'Dining Table',
    category: 'Home & Living',
    price: 18000,
    shop: 'Addis Market',
    image: 'dining_table'
  },
  {
    name: 'Table Lamp',
    category: 'Home & Living',
    price: 3200,
    shop: 'Smart Shop',
    image: 'table_lamp'
  },
  {
    name: 'Air Purifier',
    category: 'Home & Living',
    price: 12000,
    shop: 'Home Hub',
    image: 'air_purifier'
  },
  {
    name: 'White Sneakers',
    category: 'Fashion',
    price: 5200,
    shop: 'Ethio Store',
    image: 'sneakers_white_style'
  },
  {
    name: 'Black Running Shoes',
    category: 'Fashion',
    price: 6800,
    shop: 'Addis Market',
    image: 'running_shoes_black_style'
  },
  {
    name: 'Brown Leather Boots',
    category: 'Fashion',
    price: 7200,
    shop: 'Smart Shop',
    image: 'leather_boots'
  },
  {
    name: 'Summer Sandals',
    category: 'Fashion',
    price: 3500,
    shop: 'Home Hub',
    image: 'summer_sandals'
  },
  {
    name: 'Black Hoodie',
    category: 'Fashion',
    price: 3800,
    shop: 'Ethio Store',
    image: 'hoodie_black'
  },
  {
    name: 'Skincare Set',
    category: 'Beauty & Health',
    price: 1850,
    shop: 'Beauty Corner',
    image: 'skincare_products'
  },
  {
    name: 'Perfume',
    category: 'Beauty & Health',
    price: 3200,
    shop: 'Ethio Store',
    image: 'perfume_bottle'
  },
  {
    name: 'Hair Care Set',
    category: 'Beauty & Health',
    price: 1700,
    shop: 'Smart Shop',
    image: 'haircare_bottles'
  },
  {
    name: 'Makeup Kit',
    category: 'Beauty & Health',
    price: 2400,
    shop: 'Beauty Corner',
    image: 'makeup_palette'
  },
  {
    name: 'Electric Toothbrush',
    category: 'Beauty & Health',
    price: 750,
    shop: 'Addis Market',
    image: 'electric_toothbrush'
  },
  {
    name: 'Rice 5kg',
    category: 'Groceries',
    price: 950,
    shop: 'Home Hub',
    image: 'rice_bag'
  },
  {
    name: 'Cooking Oil 1L',
    category: 'Groceries',
    price: 1200,
    shop: 'Addis Market',
    image: 'cooking_oil'
  },
  {
    name: 'Sugar 1kg',
    category: 'Groceries',
    price: 900,
    shop: 'Home Hub',
    image: 'sugar_bag'
  },
  {
    name: 'Milk 1L',
    category: 'Groceries',
    price: 1100,
    shop: 'Ethio Store',
    image: 'milk_carton'
  },
  {
    name: 'Fresh Vegetables',
    category: 'Groceries',
    price: 1500,
    shop: 'Addis Market',
    image: 'fresh_vegetables'
  },
  {
    name: 'Programming Book',
    category: 'Books',
    price: 420,
    shop: 'Ethio Store',
    image: 'programming_book'
  },
  {
    name: 'Novel Book',
    category: 'Books',
    price: 380,
    shop: 'Book World',
    image: 'novel_book'
  },
  {
    name: 'Science Book',
    category: 'Books',
    price: 450,
    shop: 'Book World',
    image: 'science_book'
  },
  {
    name: 'English Dictionary',
    category: 'Books',
    price: 350,
    shop: 'Ethio Store',
    image: 'dictionary_book'
  },
  {
    name: 'Self Help Book',
    category: 'Books',
    price: 400,
    shop: 'Book World',
    image: 'self_help_book'
  }
];
const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const shopFilter = document.getElementById('shopFilter');
const minPrice = document.getElementById('minPrice');
const maxPrice = document.getElementById('maxPrice');
const emptyState = document.getElementById('emptyState');
const resultsText = document.getElementById('resultsText');
const categoryFilters = document.getElementById('categoryFilters');
const categories = [...new Set(products.map(p => p.category))];
categoryFilters.innerHTML = categories.map(c => `<label><input type="checkbox" name="category" value="${c}"> ${c}</label>`).join('');

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const selected = [...document.querySelectorAll('input[name="category"]:checked')].map(x => x.value);
  const min = minPrice.value === '' ? 0 : Number(minPrice.value);
  const max = maxPrice.value === '' ? Infinity : Number(maxPrice.value);
  let list = products.filter(p => {
    const search = [p.name, p.category, p.shop].join(' ').toLowerCase().includes(term);
    return search && (selected.length === 0 || selected.includes(p.category)) && (!shopFilter.value || p.shop === shopFilter.value) && p.price >= min && p.price <= max;
  });
  if (sortSelect.value === 'low') list.sort((a, b) => a.price - b.price);
  if (sortSelect.value === 'high') list.sort((a, b) => b.price - a.price);
  if (sortSelect.value === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  grid.innerHTML = list.map(p => `<article class="product-card"><div class="image-wrap"><img class="product-image" src="images/${p.image}.jpg" alt="${p.name}" loading="lazy"></div><div class="product-info"><span class="category-tag">${p.category}</span><h3>${p.name}</h3><p class="shop-name">▦ ${p.shop}</p><p class="price">${p.price.toLocaleString('en-US')} ETB</p><div class="card-actions"><button class="details-btn" data-action="details" data-name="${p.name}">View Details</button><button class="compare-btn" data-action="compare" data-name="${p.name}">Compare Prices</button></div></div></article>`).join('');
  emptyState.hidden = list.length !== 0;
  resultsText.textContent = `Showing ${list.length} of ${products.length} products`;
}
searchInput.addEventListener('input', renderProducts);
document.getElementById('searchButton').addEventListener('click', renderProducts);
sortSelect.addEventListener('change', renderProducts);
shopFilter.addEventListener('change', renderProducts);
categoryFilters.addEventListener('change', renderProducts);
document.getElementById('applyPrice').addEventListener('click', renderProducts);
document.getElementById('clearFilters').addEventListener('click', () => {
  searchInput.value = '';
  minPrice.value = '';
  maxPrice.value = '';
  shopFilter.value = '';
  sortSelect.value = 'featured';
  document.querySelectorAll('input[name="category"]').forEach(x => x.checked = false);
  renderProducts();
});
grid.addEventListener('click', e => {
  const b = e.target.closest('button[data-action]');
  if (!b) return;
  const p = products.find(x => x.name === b.dataset.name);
  if (b.dataset.action === 'details') alert(`${p.name}\nCategory: ${p.category}\nShop: ${p.shop}\nSample price: ${p.price.toLocaleString('en-US')} ETB`);
  else alert(`Price comparison for ${p.name} will be connected when the group adds real shop price data.`);
});
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));
renderProducts();