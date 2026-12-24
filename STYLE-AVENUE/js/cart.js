// cart.js - shopping bag, quantities and subtotal.
function addToBag(product) {
  const bag = loadList("bag");
  const found = bag.find(function (item) { return item.id === product.id; });
  if (found) {
    found.quantity++;
  } else {
    bag.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  }
  saveList("bag", bag);
}

function changeQuantity(id, amount) {
  const bag = loadList("bag");
  const found = bag.find(function (item) { return item.id === id; });
  found.quantity = Math.max(1, found.quantity + amount); // never below 1
  saveList("bag", bag);
  showBag();
}

function removeFromBag(id) {
  saveList("bag", loadList("bag").filter(function (item) { return item.id !== id; }));
  showBag();
}

function showBag() {
  const list = document.getElementById("cart-list");
  if (!list) return; // not on the bag page
  let html = "";
  let total = 0;
  let count = 0;
  loadList("bag").forEach(function (item) {
    total += item.price * item.quantity;
    count += item.quantity;
    html += `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <span>$${item.price}</span>
        <button class="button light" data-action="minus" data-id="${item.id}" aria-label="Decrease">-</button>
        <span>${item.quantity}</span>
        <button class="button light" data-action="plus" data-id="${item.id}" aria-label="Increase">+</button>
        <button class="button light" data-action="remove" data-id="${item.id}">Remove</button>
      </div>`;
  });
  list.innerHTML = html || "<p>Your bag is empty.</p>";

  const summary = document.getElementById("cart-summary");
  summary.innerHTML = "";
  if (count > 0) {
    summary.innerHTML = `<h2>Subtotal: $${total.toFixed(2)}</h2><p>Items: ${count}</p><button class="button" id="checkout">Demo checkout</button><p id="checkout-message"></p>`;
    document.getElementById("checkout").addEventListener("click", function () {
      document.getElementById("checkout-message").textContent = "Demo only. No payment was taken.";
    });
  }
}
showBag();
