const productsContainer = document.querySelector(".products");

function renderProducts(filteredProducts) {
  productsContainer.innerHTML = ""; // Clear existing products

  filteredProducts.forEach((item) => {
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
    addToCartBtn.textContent = "Add To Cart";

    productItem.append(
      productImg,
      productName,
      productPrice,
      productCategory,
      addToCartBtn
    );

    productsContainer.appendChild(productItem);
  });
}

// show all products initially
renderProducts(productList);