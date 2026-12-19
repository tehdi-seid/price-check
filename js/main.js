(function () {
  const page = document.body.dataset.page;
  const navigation = window.PriceCheckerNavigation;
  const categories = window.PriceCheckerData.categories;

  if (page === "categories") {
    navigation.renderCategories(document.getElementById("categories-grid"), categories);
    return;
  }

  if (page !== "products") return;

  const categoryId = new URLSearchParams(window.location.search).get("category");
  const category = navigation.findCategory(categoryId);
  const heading = document.getElementById("category-name");

  if (!category) {
    document.title = "PriceChecker | Category not found";
    heading.textContent = "Category not found";
    document.getElementById("category-description").textContent =
      "Choose a category to browse products and sample prices.";
    document.getElementById("product-controls").hidden = true;
    document.getElementById("products-status").hidden = true;
    document.getElementById("products-empty").hidden = true;
    return;
  }

  document.title = "PriceChecker | " + category.name;
  heading.textContent = category.name;
  document.getElementById("category-description").textContent =
    category.description + " Compare sample prices on popular picks.";

  const searchForm = document.getElementById("product-controls");
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("product-sort");
  const productsGrid = document.getElementById("products-grid");
  const productsStatus = document.getElementById("products-status");
  const productsEmpty = document.getElementById("products-empty");

  function updateProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const sortOrder = sortSelect.value;
    let visibleProducts = category.products.filter(function (product) {
      return product.name.toLocaleLowerCase().includes(query);
    });

    if (sortOrder === "low-to-high") {
      visibleProducts = visibleProducts.slice().sort(function (first, second) {
        return first.price - second.price;
      });
    } else if (sortOrder === "high-to-low") {
      visibleProducts = visibleProducts.slice().sort(function (first, second) {
        return second.price - first.price;
      });
    }

    navigation.renderProducts(productsGrid, visibleProducts);
    productsStatus.textContent =
      visibleProducts.length +
      (visibleProducts.length === 1 ? " product" : " products") +
      " shown";
    productsEmpty.hidden = visibleProducts.length > 0;
    productsGrid.hidden = visibleProducts.length === 0;
  }

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    updateProducts();
  });
  searchInput.addEventListener("input", updateProducts);
  sortSelect.addEventListener("change", updateProducts);
  updateProducts();
})();
