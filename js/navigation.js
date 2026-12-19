(function () {
  function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function renderCategories(container, categories) {
    categories.forEach(function (category) {
      const card = createElement("article", "category-card");

      const visual = createElement("span", "category-card__visual");
      const image = createElement("img", "category-card__image");
      image.src = category.image;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      const icon = createElement("i", "category-card__icon " + category.icon);
      icon.setAttribute("aria-hidden", "true");
      visual.append(image, icon);

      const content = createElement("span", "category-card__content");
      content.append(createElement("span", "category-card__name", category.name));

      const productLink = createElement("a", "category-card__button", "View Products ");
      productLink.href =
        "pages/products.html?category=" + encodeURIComponent(category.id);
      productLink.setAttribute("aria-label", "View " + category.name + " products");
      productLink.append(createElement("span", "", "→"));

      card.append(visual, content, productLink);
      container.append(card);
    });
  }

  function renderProducts(container, products) {
    container.replaceChildren();

    products.forEach(function (product) {
      const card = createElement("article", "product-card");
      const imageWrap = createElement("div", "product-card__image-wrap");
      const image = createElement("img", "product-card__image");
      image.src = product.image;
      image.alt = product.name;
      image.loading = "lazy";
      image.decoding = "async";
      imageWrap.append(image);

      const details = createElement("div", "product-card__details");
      details.append(
        createElement("h2", "product-card__name", product.name),
        createElement("p", "product-card__price", window.PriceCheckerData.formatPrice(product.price)),
        createElement("span", "product-card__note", "Sample price"),
      );
      card.append(imageWrap, details);
      container.append(card);
    });
  }

  function findCategory(id) {
    return window.PriceCheckerData.categories.find(function (category) {
      return category.id === id;
    });
  }

  window.PriceCheckerNavigation = {
    findCategory: findCategory,
    renderCategories: renderCategories,
    renderProducts: renderProducts,
  };
})();
