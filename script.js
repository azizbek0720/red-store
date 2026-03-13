"use strict";

import renderProduct from "./src/pages/products/products.js";

const productRow1 = document.querySelector(".featured-products .row");
const productRow2 = document.querySelector(".latest-products .row");

// const BASE_URL = "https://fakestoreapi.com/products";
// let filteredProducts = [];

// async function api() {
//   const res = await fetch(BASE_URL);
//   const data = await res.json();

//   renderProducts(data);

//   selectElm.addEventListener("change", (e) => {
//     filteredProducts = [...data].filter((item) => {
//       if (e.target.value === "all") return [...data];
//       return item.category === e.target.value;
//     });
//     renderProducts(filteredProducts);
//   });
// }
// api();

/** ------------ RENDER FUNCTIONS ------------- */

// Render product function

function renderProducts(data) {
  for (let i = 0; i < 4; i++) {
    if (productRow1) productRow1.appendChild(renderProduct(data[i]));
  }

  for (let i = 5; i < 13; i++) {
    if (productRow2) productRow2.appendChild(renderProduct(data[i]));
  }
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
