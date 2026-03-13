"use strict";

// Render product function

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

export default renderProduct;
