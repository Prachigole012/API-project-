// main.js - code shared by every page.

// 1. Navbar and footer are written once here and placed into every page.
document.getElementById("header").innerHTML = `
  <nav id="nav">
    <a class="logo" href="index.html">STYLE AVENUE</a>
    <button class="menu-button button" id="menu-button">Menu</button>
    <a href="shop.html">Shop</a>
    <a href="new-arrivals.html">New Arrivals</a>
    <a href="wishlist.html">Wishlist</a>
    <a href="cart.html">Bag</a>
  </nav>`;
document.getElementById("footer").innerHTML = "<p>STYLE AVENUE. Learning project, no real orders.</p>";

document.getElementById("menu-button").addEventListener("click", function () {
  document.getElementById("nav").classList.toggle("open");
});

// 2. localStorage only stores text, so we convert with JSON.
function loadList(key) {
  return JSON.parse(localStorage.getItem(key)) || []; // empty list the first time
}
function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

// 3. Product photo, or a plain box if there is no image.
function photoHTML(product) {
  if (product.image) {
    return `<img class="photo" src="${product.image}" alt="${product.name}">`;
  }
  return '<div class="photo">No photo</div>';
}

// 4. One reusable product card. data-id remembers which product a button is for.
function cardHTML(product, action, label) {
  return `
    <article class="card">
      <a href="product-details.html?id=${product.id}">
        ${photoHTML(product)}
        <h3>${product.name}</h3>
      </a>
      <p>$${product.price}</p>
      <button class="button light" data-action="${action}" data-id="${product.id}">${label}</button>
    </article>`;
}

function showProducts(containerId, products) {
  let html = "";
  products.forEach(function (product) {
    html += cardHTML(product, "save", "Add to wishlist");
  });
  document.getElementById(containerId).innerHTML = html;
}

// 5. One click listener for all product buttons, even ones added later.
document.addEventListener("click", async function (event) {
  const action = event.target.dataset.action;
  const id = event.target.dataset.id;
  if (!action) return;

  const product = findProduct(id);

  if (action === "save") { addToWishlist(product); event.target.textContent = "Saved"; }
  if (action === "bag") { addToBag(product); event.target.textContent = "Added to bag"; }
  if (action === "unsave") removeFromWishlist(id);
  if (action === "plus") changeQuantity(id, 1);
  if (action === "minus") changeQuantity(id, -1);
  if (action === "remove") removeFromBag(id);
});

// 6. Home and New Arrivals sections (runs only if the page has them).
async function showHomeAndNew() {
  const grid = document.getElementById("new-grid");
  if (!grid && !document.getElementById("categories")) return;
  if (grid) grid.textContent = "Loading...";
  const products = await getProducts();
  if (grid) {
    let newItems = products.filter(function (item) { return item.isNew; });
    if (grid.dataset.limit) newItems = newItems.slice(0, Number(grid.dataset.limit));
    showProducts("new-grid", newItems);
  }

  // Category links are built from the products, without repeats.
  const box = document.getElementById("categories");
  if (box) {
    const names = [];
    let html = '<a class="button light" href="shop.html">All</a>';
    products.forEach(function (item) {
      if (!names.includes(item.category)) {
        names.push(item.category);
        html += `<a class="button light" href="shop.html?category=${item.category}">${item.category}</a>`;
      }
    });
    box.innerHTML = html;
  }
}
showHomeAndNew();
