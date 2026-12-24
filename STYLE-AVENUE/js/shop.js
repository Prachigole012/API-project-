// shop.js - search, suggestions and category filter.
const searchInput = document.getElementById("search-input");
const suggestions = document.getElementById("suggestions");

// Returns products whose name contains the typed word.
async function findByName(word) {
  const products = await getProducts();
  return products.filter(function (item) {
    return item.name.toLowerCase().includes(word.toLowerCase());
  });
}

function showResults(results) {
  showProducts("shop-grid", results);
  document.getElementById("message").textContent = results.length ? "" : "No products found. Try another word, or check the Console for an error.";
}

// Suggestions appear while typing.
searchInput.addEventListener("input", async function () {
  suggestions.innerHTML = "";
  if (searchInput.value.trim() === "") return;
  const matches = await findByName(searchInput.value.trim());
  suggestions.innerHTML = "";
  matches.slice(0, 4).forEach(function (item) {
    suggestions.innerHTML += `<button type="button" class="button light">${item.name}</button>`;
  });
});

// Clicking a suggestion searches for it.
suggestions.addEventListener("click", async function (event) {
  if (event.target.tagName !== "BUTTON") return;
  searchInput.value = event.target.textContent;
  suggestions.innerHTML = "";
  showResults(await getProducts(searchInput.value));
});

document.getElementById("search-form").addEventListener("submit", async function (event) {
  event.preventDefault(); // stop the page from reloading
  suggestions.innerHTML = "";
  const word = searchInput.value.trim().toLowerCase();
  if (word === "") return;
  document.getElementById("message").textContent = "Loading...";
  showResults(await getProducts(word));
});

// First load: read ?category=... from the address bar.
async function startShop() {
  const category = new URLSearchParams(window.location.search).get("category");
  let products = await getProducts();
  if (category) {
    products = products.filter(function (item) { return item.category === category; });
  }
  showResults(products);
}
startShop();
