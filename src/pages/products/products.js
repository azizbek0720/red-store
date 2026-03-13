"use strict";

import getProducts from "../../services/get-products.js";
import renderProduct from "./product.js";

const allProductsRow = document.querySelector(".all-products .row");
const selectElm = document.querySelector(".all-products select");
let filteredProducts = [];

/** ------------ RENDER FUNCTIONS ------------- */

// Render products function

getProducts().then((products) => {
  renderProducts(products);
  selectElm.addEventListener("change", (e) => {
    filteredProducts = products.filter((item) => {
      if (e.target.value === "all") return [...products];
      return item.category === e.target.value;
    });
    renderProducts(filteredProducts);
  });
});

function renderProducts(data) {
  allProductsRow.textContent = "";
  for (let i = 0; i < data.length; i++) {
    allProductsRow.appendChild(renderProduct(data[i]));
  }
}
