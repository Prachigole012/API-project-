// wishlist.js - add, remove and show saved products.
function addToWishlist(product) {
  const list = loadList("wishlist");
  const exists = list.find(function (item) { return item.id === product.id; });
  if (!exists) {
    list.push(product);
    saveList("wishlist", list);
  }
}

function removeFromWishlist(id) {
  const list = loadList("wishlist").filter(function (item) { return item.id !== id; });
  saveList("wishlist", list);
  showWishlist();
}

function showWishlist() {
  const grid = document.getElementById("wishlist-grid");
  if (!grid) return; // not on the wishlist page
  let html = "";
  loadList("wishlist").forEach(function (product) {
    html += cardHTML(product, "unsave", "Remove");
  });
  grid.innerHTML = html || "<p>Nothing saved yet. Browse the shop to add pieces.</p>";
}
showWishlist();
