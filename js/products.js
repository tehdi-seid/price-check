(function () {
  const categories = [
    {
      id: "electronics",
      name: "Electronics",
      icon: "fa-solid fa-mobile-screen-button",
      description: "Phones, laptops, headphones, and cameras.",
      image: "categories/electronics/electronics.png",
      products: [
        {
          name: "Nova X Pro Smartphone",
          price: 799.99,
          image:
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Aero 14-inch Laptop",
          price: 1099,
          image:
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Studio Wireless Headphones",
          price: 149.5,
          image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
    {
      id: "fashion",
      name: "Fashion",
      icon: "fa-solid fa-shirt",
      description: "Clothes, shoes, bags, and everyday accessories.",
      image: "categories/fashion/fashion.png",
      products: [
        {
          name: "Everyday Canvas Sneakers",
          price: 68,
          image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Classic Leather Crossbody",
          price: 92.5,
          image:
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Soft Cotton Knit Sweater",
          price: 54.99,
          image:
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
    {
      id: "furniture",
      name: "Furniture",
      icon: "fa-solid fa-couch",
      description: "Sofas, tables, chairs, and beds for every room.",
      image: "categories/furniture/furniture.png",
      products: [
        {
          name: "Haven Two-Seater Sofa",
          price: 849,
          image:
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Oak Round Dining Table",
          price: 429.99,
          image:
            "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Modern Lounge Chair",
          price: 279,
          image:
            "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
    {
      id: "groceries",
      name: "Groceries",
      icon: "fa-solid fa-basket-shopping",
      description: "Fresh produce, pantry staples, and drinks.",
      image: "categories/groceries/groceries.png",
      products: [
        {
          name: "Organic Seasonal Produce Box",
          price: 28.5,
          image:
            "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Farmhouse Extra Virgin Olive Oil",
          price: 16.99,
          image:
            "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Whole Bean House Coffee",
          price: 13.25,
          image:
            "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
    {
      id: "books-stationery",
      name: "Books & Stationery",
      icon: "fa-solid fa-book-open",
      description: "Books, notebooks, pens, and office essentials.",
      image: "categories/books-stationery/books-stationery.png",
      products: [
        {
          name: "The Art of Small Habits",
          price: 18.99,
          image:
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Linen Hardcover Notebook",
          price: 12.5,
          image:
            "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Everyday Fine-tip Pen Set",
          price: 9.75,
          image:
            "https://images.unsplash.com/photo-1455390582262-044c42f1365e?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
    {
      id: "beauty-care",
      name: "Beauty & Personal Care",
      icon: "fa-solid fa-spa",
      description: "Skincare, haircare, and everyday cosmetics.",
      image: "categories/beauty-personal-care/beauty-personal-care.png",
      products: [
        {
          name: "Daily Hydration Face Cream",
          price: 32,
          image:
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Botanical Repair Hair Oil",
          price: 24.5,
          image:
            "https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Everyday Glow Makeup Set",
          price: 39.99,
          image:
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
    {
      id: "sports-fitness",
      name: "Sports & Fitness",
      icon: "fa-solid fa-dumbbell",
      description: "Sportswear, balls, and home workout equipment.",
      image: "categories/sports-fitness/sports-fitness.png",
      products: [
        {
          name: "Performance Training Leggings",
          price: 58,
          image:
            "https://images.unsplash.com/photo-1506629905607-d9c297d53e11?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Pro Match Soccer Ball",
          price: 34.99,
          image:
            "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0b2f?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Adjustable Dumbbell Pair",
          price: 119,
          image:
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
    {
      id: "baby-kids",
      name: "Baby & Kids",
      icon: "fa-solid fa-baby",
      description: "Toys, baby clothes, and childcare must-haves.",
      image: "categories/baby-kids/baby-kids.png",
      products: [
        {
          name: "Stack & Sort Wooden Blocks",
          price: 26.5,
          image:
            "https://images.unsplash.com/photo-1599623560574-39d485900c95?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Organic Cotton Baby Romper",
          price: 22,
          image:
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Compact Everyday Stroller",
          price: 249.99,
          image:
            "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
    {
      id: "home-kitchen",
      name: "Home & Kitchen",
      icon: "fa-solid fa-house",
      description: "Cookware, appliances, decor, and cleaning supplies.",
      image: "categories/home-kitchen/home-kitchen.png",
      products: [
        {
          name: "Ceramic Nonstick Cookware Set",
          price: 129.99,
          image:
            "https://images.unsplash.com/photo-1584990347449-a8f7e938c88b?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Pour-over Coffee Maker",
          price: 44.5,
          image:
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=720&q=85",
        },
        {
          name: "Woven Tabletop Planter",
          price: 21.75,
          image:
            "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=720&q=85",
        },
      ],
    },
  ];

  window.PriceCheckerData = {
    categories: categories,
    formatPrice: new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format,
  };
})();
