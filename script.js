"use strict";

const productRow1 = document.querySelector(".featured-products .row");
const productRow2 = document.querySelector(".latest-products .row");
const allProductsRow = document.querySelector(".all-products .row");
const selectElm = document.querySelector(".all-products select");
// [...selectElm].forEach((item) => {
//   console.log(item.value);
// });

const BASE_URL = "https://fakestoreapi.com/products";
let filteredProducts = [];

async function api() {
  const res = await fetch(BASE_URL);
  const data = await res.json();

  renderProducts(data);

  selectElm.addEventListener("change", (e) => {
    filteredProducts = [...data].filter((item) => {
      if (e.target.value === "all") return [...data];
      return item.category === e.target.value;
    });
    renderProducts(filteredProducts);
  });
}
api();

/** ------------ RENDER FUNCTIONS ------------- */

// Render product function

function renderProducts(data) {
  for (let i = 0; i < 4; i++) {
    if (productRow1) productRow1.appendChild(renderProduct(data[i]));
  }

  for (let i = 5; i < 13; i++) {
    if (productRow2) productRow2.appendChild(renderProduct(data[i]));
  }

  allProductsRow.textContent = "";
  for (let i = 0; i < data.length; i++) {
    allProductsRow.appendChild(renderProduct(data[i]));
  }
}

function renderProduct(data) {
  const product = document.createElement("div");
  product.classList.add("pd-features");

  const productImg = document.createElement("img");
  productImg.src = `${data.image}`;
  const productName = document.createElement("h4");
  productName.textContent = `${data.title}`;

  const productRatings = document.createElement("div");
  productRatings.classList.add("ratings");
  productRatings.textContent = `Rating: ${data.rating.rate}`;

  const productPrice = document.createElement("p");
  productPrice.classList.add("paragraph");
  productPrice.textContent = `Price: $${data.price}`;

  const productBtn = document.createElement("button");
  productBtn.classList.add("product-btn", "btn");
  productBtn.textContent = "Add to cart";
  productBtn.addEventListener("click", () => handleProductBtn(data));

  product.append(
    productImg,
    productName,
    productPrice,
    productRatings,
    productBtn,
  );

  return product;
}

/** ----------------- HANDLE FUNCTIONS --------------- */

function handleProductBtn(product) {
  alert(`${product.title} product has added to cart!!! 😏`);
}

// const nums = [1, 2, 3, 4, 5, 6, 7];

// const newNum = nums.filter((num) => {
//   return num % 2 === 0;
// });

// console.log("newNum", newNum);
