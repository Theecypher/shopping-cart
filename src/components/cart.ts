interface CartProp {
  name: string;
  price: string;
  category: string;
  image: string;
}

const loadCart = (): CartProp[] => {
  try {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};
const Product: CartProp[] = loadCart();

const shoppingCartContainer = document.querySelector(".shopping_cart");

Product.map((item: CartProp) => {
  const productItem = document.createElement("li");
  productItem.classList.add("product-item");

  productItem.innerHTML = `
      <img src="${item.image}" class="product_img" />
      <p class="product_name">${item.name}</p>
      <p class="product-price">${item.price}</p>
      <p class="category">${item.category}</p>
     
    `;

  shoppingCartContainer?.appendChild(productItem);
});

const removeNonAlphanumeric = (input: string) => {
  const cleaned = input.replace(/[^0-9.]/g, "");
  return parseFloat(cleaned);
};

const priceEls = document.querySelectorAll(".product-price");
const subTotalEl = document.querySelector(".sub-total") as HTMLParagraphElement;
const totalEl = document.querySelector(".total-price") as HTMLParagraphElement;
const taxesEl = document.querySelector(".tax") as HTMLParagraphElement;
// const subTotalEl = document.querySelector(".")

// console.log(price);

// price.forEach((item) => {
//   const value = item.textContent;

//   const stringConvertedToNum = removeNonAlphanumeric(value);

//   console.log(stringConvertedToNum);
// });

const pricesArray: number[] = Array.from(priceEls).map((item) => {
  const value = item.textContent || "";
  return removeNonAlphanumeric(value);
});

console.log(pricesArray);

let sum = 0;
for (let i = 0; i < pricesArray.length; i++) {
  sum += pricesArray[i];
}

console.log(sum);

subTotalEl.textContent = sum.toFixed(2); // 120.50

const calculateTaxes = () => {
  const taxPercentage = 10;

  const taxValue = (sum * taxPercentage) / 100;

  return taxValue;
};

taxesEl.textContent = calculateTaxes().toFixed(2);

calculateTaxes();

const Total = sum + calculateTaxes();

totalEl.textContent = Total.toFixed(2);

// const removeNonAlphanumeric = (input: string) => {
//   const value = input
//     .split("")
//     .filter((char) => /[0-9.]/.test(char))
//     .join("");
//   return parseInt(value);
// };
