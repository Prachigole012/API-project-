// product.js - details and similar products.
async function showProductPage() {
  const id = new URLSearchParams(window.location.search).get("id"); // e.g. ?id=d1
  const product = findProduct(id);
  const box = document.getElementById("product");

  if (!product) {
    box.innerHTML = '<p>Product not found. <a href="shop.html">Go to the shop</a></p>';
    return;
  }

  // Full description and reviews need their own endpoints (not connected yet).
  box.innerHTML = `
    <div class="detail">
      ${photoHTML(product)}
      <div>
        <h1>${product.name}</h1>
        <p>$${product.price}</p>
        <p>${product.description || "No description available."}</p>
        <p>${product.reviewSummary || "No review summary available."}</p>
        <button class="button" data-action="bag" data-id="${product.id}">Add to bag</button>
        <button class="button light" data-action="save" data-id="${product.id}">Add to wishlist</button>
      </div>
    </div>`;

  const products = await getProducts();
  showProducts("similar-grid", products.filter(function (item) {
    return item.category === product.category && item.id !== product.id;
  }).slice(0, 4));
}
showProductPage();
