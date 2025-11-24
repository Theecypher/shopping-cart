// ================== TYPES =================

interface ProductProps {
  name: string;
  price: string;
  image: string;
  category: string;
  rating: number | string;
}

interface CartProp {
  name: string;
  price: string;
  category: string;
  image: string;
}

// ----------------- PRODUCT LIST --------------------------
const productList = [
  {
    name: "Elegant gold hoops",
    price: "$15.00",
    image: "../assets/products/earring1.jpg",
    category: "jewelry",
    rating: 3.9,
  },
  {
    name: "Black headset with keyboard",
    price: "$55.00",
    image: "../assets/products/electronic1.jpg",
    category: "electronic",
    rating: 4.3,
  },
  {
    name: "apple laptop",
    price: "$140",
    image: "../assets/products/electronic2.jpg",
    category: "electronic",
    rating: 4.2,
  },
  {
    name: "white apple laptop",
    price: "$170",
    image: "../assets/products/electronic3.jpg",
    category: "electronic",
    rating: 4.5,
  },
  {
    name: "blue shirt",
    price: "$15",
    image: "../assets/products/men2.jpg",
    category: "Men's clothing",
    rating: 3.4,
  },
  {
    name: "black shoe",
    price: "$35",
    image: "../assets/products/men1.jpg",
    category: "Men's clothing",
    rating: 2.3,
  },
  {
    name: "gold necklace",
    price: "$40",
    image: "../assets/products/necklace1.jpg",
    category: "jewelry",
    rating: 4.2,
  },
  {
    name: "necklace",
    price: "$17",
    image: "../assets/products/necklace2.jpg",
    category: "jewelry",
    rating: 3.2,
  },
  {
    name: "white hills",
    price: "$38",
    image: "../assets/products/women1.jpg",
    category: "ladies clothing",
    rating: 4.1,
  },
  {
    name: "black hand bag",
    price: "$42",
    image: "../assets/products/women2.jpg",
    category: "ladies clothing",
    rating: 4.0,
  },
  {
    name: "Woman's clothing",
    price: "$5.00",
    image: "../assets/products/women3.jpg",
    category: "ladies clothing",
    rating: 5.8,
  },
  {
    name: "",
    price: "",
    image: "../assets/products/women4.jpg",
    category: "ladies clothing",
    rating: "3.2",
  },
  {
    name: "Woman's belt",
    price: "40.34",
    image: "../assets/products/women5.jpg",
    category: "ladies clothing",
    rating: "",
  },
  {
    name: "",
    price: "$56",
    image: "../assets/products/women6.jpg",
    category: "ladies",
    rating: "4.7",
  },
];

// ======================= CART STORAGE FUNCTIONS =============================
const loadCart = (): CartProp[] => {
  try {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveCart = (cart: CartProp[]) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// ===================== RENDER PRODUCTS ===================
const productContainer = document.querySelector(
  ".products"
) as HTMLUListElement;

const renderProducts = (products: ProductProps[]) => {
  productContainer.innerHTML = "";

  products.forEach((item) => {
    const li = document.createElement("li");
    li.className = "product-item";

    li.innerHTML = `
      <img src="${item.image}" class="product_img" />
      <p class="product_name">${item.name}</p>
      <p class="product-price">${item.price}</p>
      <p class="category">${item.category}</p>
      <div class="button_container">
        <button class="rate-btn">${item.rating}</button>
        <button class="add-to-cart-btn">Add to cart</button>
      </div>
    `;

    productContainer.appendChild(li);
  });

  attachCartActions();
};

// =========================== ATTACH ACTIONS ===============================
const attachCartActions = () => {
  const buttons = document.querySelectorAll(".add-to-cart-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const button = e.target as HTMLButtonElement;
      const productEl = button.closest("li");

      const name = productEl?.querySelector(".product_name")!.textContent!;
      const price = productEl?.querySelector(".product-price")!.textContent!;
      const category = productEl?.querySelector(".category")!.textContent!;
      const image = (
        productEl?.querySelector(".product_img") as HTMLImageElement
      ).src;

      const cart = loadCart();
      const exists = cart.find((item) => item.name === name);

      if (button.textContent === "Add to Cart") {
        button.textContent = "Remove";

        if (!exists) {
          cart.push({ name, price, category, image });
          saveCart(cart);
        }
      } else {
        button.textContent = "Add to Cart";

        const updated = cart.filter((item) => item.name !== name);
        saveCart(updated);
      }
    });
  });
};

// ========================= FILTERS / SEARCH =================================
const filterOptions = document.querySelectorAll(".filter-option");

filterOptions.forEach((option) => {
  option.addEventListener("click", (e) => {
    const label = (e.currentTarget as HTMLElement)
      .textContent!.trim()
      .toLowerCase();

    let filtered = productList;

    if (label.includes("men")) {
      filtered = productList.filter((p) =>
        p.category.toLowerCase().includes("men")
      );
    } else if (label.includes("ladies")) {
      filtered = productList.filter((p) =>
        p.category.toLowerCase().includes("ladies")
      );
    } else if (label.includes("jewel")) {
      filtered = productList.filter((p) =>
        p.category.toLowerCase().includes("jewel")
      );
    } else if (label.includes("elect")) {
      filtered = productList.filter((p) =>
        p.category.toLowerCase().includes("elect")
      );
    }

    renderProducts(filtered);
  });
});

const searchInput = document.querySelector(".search_input") as HTMLInputElement;
const searchContainer = document.querySelector(".search_container");

searchContainer?.addEventListener("click", () => {
  searchInput.classList.add("show");
  searchInput.focus();
});

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = productList.filter((p) =>
    p.name.toLowerCase().includes(value)
  );

  renderProducts(filtered);
});

renderProducts(productList);
