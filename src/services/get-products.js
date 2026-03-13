const BASE_URL = "https://fakestoreapi.com/products";

async function getProducts() {
  const res = await fetch(BASE_URL);
  const data = await res.json();

  return data;
}

export default getProducts;
