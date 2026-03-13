"use strict";

import renderProduct from "../products/product.js";
import getProducts from "../../services/get-products.js";

const productRow1 = document.querySelector(".featured-products .row");
const productRow2 = document.querySelector(".latest-products .row");

/** ------------ RENDER FUNCTIONS ------------- */

// Render product function

function renderProducts() {
  getProducts().then((data) => {
    for (let i = 0; i < 4; i++) {
      if (productRow1) productRow1.appendChild(renderProduct(data[i]));
    }

    for (let i = 5; i < 13; i++) {
      if (productRow2) productRow2.appendChild(renderProduct(data[i]));
    }
  });
}

renderProducts();

/** ----------------- HANDLE FUNCTIONS --------------- */
