const productsContainer = document.querySelector(".products");

interface ProductProp {
  name: string;
  price: string;
  image: string;
  category: string;
  rating: number;
}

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

const renderProducts = (filteredProducts: any) => {
  if (productsContainer) {
    productsContainer.innerHTML = "";
  }

  filteredProducts.map((item: ProductProp) => {
    const productItem = document.createElement("li");
    productItem.classList.add("product-item");

    const productImg = document.createElement("img");
    productImg.src = item.image;
    productImg.classList.add("product_img");

    const productName = document.createElement("p");
    productName.classList.add("product_name");
    productName.textContent = item.name;

    const productPrice = document.createElement("p");
    productPrice.classList.add("product-price");
    productPrice.textContent = item.price;

    const productCategory = document.createElement("p");
    productCategory.classList.add("category");
    productCategory.textContent = item.category;

    const addToCartBtn = document.createElement("button");
    addToCartBtn.classList.add("add-to-cart-btn");
    addToCartBtn.textContent = "Add to cart";

    const rateBtn = document.createElement("button");
    rateBtn.classList.add("rate-btn");
    rateBtn.textContent = "5.7";

    const buttonContainer = document.createElement("card");
    buttonContainer.classList.add("button_container");
    buttonContainer.append(rateBtn, addToCartBtn);

    productItem.append(
      productImg,
      productName,
      productPrice,
      productCategory,
      buttonContainer
    );

    productsContainer?.appendChild(productItem);
  });
};

renderProducts(productList);

const filterOptions = document.querySelectorAll(".filter-option");

filterOptions.forEach((option) => {
  option.addEventListener("click", (e) => {
    // use currentTarget so you always get the element the listener is on
    const clicked = e.currentTarget as HTMLElement;
    const label = clicked.textContent?.trim().toLowerCase() ?? "";

    let filteredProducts;

    if (label.includes("men")) {
      filteredProducts = productList.filter((p) =>
        p.category.toLowerCase().includes("men")
      );
    }
    // else if (label.includes("ladies")) {
    //   filteredProducts = productList.filter((p) =>
    //     p.category.toLowerCase().includes("ladies")
    //   );
    // }
    else if (label.includes("ladies")) {
      filteredProducts = productList.filter((p) =>
        p.category.toLowerCase().includes("ladies")
      );
    } else if (label.includes("jewel") || label.includes("jewer")) {
      // tolerate misspellings
      filteredProducts = productList.filter((p) =>
        p.category.toLowerCase().includes("jewel")
      );
    } else if (label.includes("elect")) {
      // matches electronic / electronics
      filteredProducts = productList.filter((p) =>
        p.category.toLowerCase().includes("elect")
      );
    } else {
      filteredProducts = productList;
    }

    renderProducts(filteredProducts);
  });
});

const searchInput = document.querySelector(
  ".search_input "
) as HTMLInputElement;
const searchContainer = document.querySelector(".search_container");

searchContainer?.addEventListener("click", (e) => {
  searchInput.classList.remove("hide");
  searchInput.classList.add("show");
  searchInput.focus();
});

searchInput.addEventListener("input", (e) => {
  const searchValue = (e.target as HTMLInputElement).value;

  searchProducts(searchValue);
});

// FILTER PPRODUCTS BASED ON SEARCH
const searchProducts = (searchValue: string) => {
  const fils = productList.filter((product) =>
    product.name.toLowerCase().includes(searchValue)
  );

  renderProducts(fils);
};

type cartProductProp = {
  selectedProductCategory: string | "";
  selectedProductImg: string | "";
  selectedProductName: string | "";
  selectedProductPrize: string | "";
};

// GET PRODUCTS FROM LOCALSTORAGE
const loadProductsFromStorage = (): cartProductProp[] => {
  try {
    const storedProducts = localStorage.getItem("product");
    if (storedProducts) {
      return JSON.parse(storedProducts);
    }
  } catch (error) {
    console.error("Error Fetching Product from local storage");
  }
  return [];
};

const Product: cartProductProp[] = loadProductsFromStorage();

// ADD PRODUCT TO LOCALSTORAGE
const AddProductToLocalStorage = (product: cartProductProp[]) => {
  localStorage.setItem("product", JSON.stringify(product));
};

// REMOVE PRODUCT FROM LOCALSTORAGE
const removeProductFromLocalStorage = (product: cartProductProp) => {
  const products = loadProductsFromStorage();

  const updatedProducts = products.filter(
    (p) => p.selectedProductName !== product.selectedProductName
  );

  AddProductToLocalStorage(updatedProducts);
};

// ======= ADD TO CART FUNCTIONALITY ====================
const addToCartBtn = document.querySelectorAll(".add-to-cart-btn");

addToCartBtn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    // btn.textContent = "Remove";

    const target = e.target as HTMLButtonElement;

    const product = target.closest("li");

    const selectedProductName =
      product?.querySelector<HTMLParagraphElement>(".product_name")
        ?.textContent ?? "";
    const selectedProductPrize =
      product?.querySelector<HTMLParagraphElement>(".product-price")
        ?.textContent ?? "";
    const selectedProductCategory =
      product?.querySelector<HTMLParagraphElement>(".category")?.textContent ??
      "";
    const ProductImg = product?.querySelector(
      ".product_img"
    ) as HTMLImageElement;
    const selectedProductImg = ProductImg.src ?? "";

    const selectedProduct = {
      selectedProductName,
      selectedProductPrize,
      selectedProductCategory,
      selectedProductImg,
    };

    const exists = Product.find(
      (item: any) => item.selectedProductName === selectedProductName
    );

    if (target.textContent === "Add to cart") {
      target.textContent = "Remove";

      if (exists) return;
      AddProductToLocalStorage(Product);
    } else {
      target.textContent = "Add to cart";
      removeProductFromLocalStorage(selectedProduct);
    }
  });
});
