// api.js - reusable RapidAPI request logic. Settings come from config.js.
// Products come from the Search Products endpoint.

// name: a key in API_ENDPOINTS. params: query values to add or replace.
// Returns the JSON data, or null if something went wrong.
async function apiRequest(name, params = {}) {
  const address = API_ENDPOINTS[name];

  if (API_KEY.startsWith("PASTE_") || API_HOST.startsWith("PASTE_") || address.startsWith("PASTE_")) {
    console.log("Please fill in config.js for: " + name);
    return null;
  }

  try {
    const url = new URL(address, "https://" + API_HOST); // joins host and path
    for (const key in params) {
      url.searchParams.set(key, params[key]);
    }

    const response = await fetch(url, {
      method: "GET",
      headers: { "x-rapidapi-key": API_KEY, "x-rapidapi-host": API_HOST }
    });

    if (!response.ok) {
      console.log("API error " + response.status + " from " + name);
      return null;
    }
    return await response.json();
  } catch (error) {
    console.log("Request failed for " + name, error); // e.g. no internet
    return null;
  }
}

// Type testEndpoint("searchProducts") in the browser Console.
async function testEndpoint(name) {
  console.log("Loading...");
  const data = await apiRequest(name);
  console.log(JSON.stringify(data, null, 2));
}

// Turns one H&M product into the simple shape our pages use.
function simplifyProduct(item) {
  const parts = (item.mainCatCode || "other").split("_");
  return {
    id: item.id,
    name: item.productName,
    price: item.prices[0].price, // first price is the current (red) price in the sample
    image: item.productImage,
    category: parts[parts.length - 1], // e.g. "jackets"
    isNew: item.newArrival,
    description: item.colorName ? "Colour: " + item.colorName : ""
  };
}

async function loadProducts(query) {
  const saved = sessionStorage.getItem("search:" + query);
  if (saved) return JSON.parse(saved); // reuse, to save your API quota

  const json = await apiRequest("searchProducts", { query: query });
  if (!json || !json.data || !json.data.products) return [];

  const products = json.data.products.map(simplifyProduct);
  sessionStorage.setItem("search:" + query, JSON.stringify(products));

  // Remember products so the details page can find them by id.
  const seen = JSON.parse(localStorage.getItem("seen")) || {};
  products.forEach(function (product) { seen[product.id] = product; });
  localStorage.setItem("seen", JSON.stringify(seen));
  return products;
}

// If two scripts ask for the same search at once, they share one request.
const pending = {};
function getProducts(query = "jacket") {
  if (!pending[query]) pending[query] = loadProducts(query);
  return pending[query];
}

function findProduct(id) {
  const seen = JSON.parse(localStorage.getItem("seen")) || {};
  return seen[id];
}
