# STYLE AVENUE

A responsive fashion shopping website built with **HTML, CSS and basic JavaScript**. It gets real products from an H&M API on RapidAPI. This is a learning project: there are no real orders or payments.

Design: **Forest Green x Organic Minimalism**. Fonts: Playfair Display (headings) and DM Sans (body).

## Features

- Search products by keyword, with suggestions while typing
- Browse products with images and prices
- Category links
- Product details page with similar products
- Wishlist (saved in the browser)
- Shopping bag with quantities, subtotal and a demo checkout (saved in the browser)
- Responsive layout for desktop, tablet and mobile

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, media queries)
- JavaScript (ES6 basics): `fetch()`, `async/await`, `localStorage`, `URLSearchParams`
- RapidAPI (H&M Hennes & Mauritz API)

No frameworks or libraries are used.

## Folder Structure

```
STYLE-AVENUE/
├── index.html
├── shop.html
├── product-details.html
├── new-arrivals.html
├── wishlist.html
├── cart.html
├── css/
│   └── style.css
├── js/
│   ├── config.js      API key, host and endpoint paths
│   ├── api.js         API requests and product conversion
│   ├── main.js        navbar, footer, product cards, button clicks
│   ├── shop.js        search, suggestions, categories
│   ├── product.js     product details page
│   ├── wishlist.js    wishlist
│   └── cart.js        shopping bag
└── assets/
    ├── images/
    └── icons/
```

## Setup

1. Create a [RapidAPI](https://rapidapi.com) account and subscribe to the H&M API.
2. Open `js/config.js`.
3. Paste your key into `API_KEY` and the host into `API_HOST`.
4. Check that each path in `API_ENDPOINTS` matches the API you subscribed to.
5. Open `index.html` in a browser (VS Code's Live Server extension works well).

Where to find the values: open an endpoint on RapidAPI and choose **JavaScript -> fetch** in the code snippets. You will see `x-rapidapi-key`, `x-rapidapi-host` and the URL.

**Use the host and paths from the same API.** Mixing them gives a `404` error.

## How It Works

1. The page calls `getProducts()` in `api.js`.
2. `api.js` sends a request using the settings in `config.js`.
3. The API returns JSON, and `simplifyProduct()` keeps only what the site needs: `id`, `name`, `price`, `image`, `category`, `isNew`, `description`.
4. `main.js` turns each product into a card on the page.
5. Wishlist and bag items are saved with `localStorage`, so they remain after a refresh.

## JavaScript Files

| File | Purpose |
|---|---|
| `config.js` | The only place for API settings |
| `api.js` | `apiRequest()`, `simplifyProduct()`, `loadProducts()`, `getProducts()`, `findProduct()` |
| `main.js` | `loadList()`, `saveList()`, `photoHTML()`, `cardHTML()`, `showProducts()`, `showHomeAndNew()` and the click listener |
| `shop.js` | `findByName()`, `showResults()`, `startShop()` and search listeners |
| `product.js` | `showProductPage()` |
| `wishlist.js` | `addToWishlist()`, `removeFromWishlist()`, `showWishlist()` |
| `cart.js` | `addToBag()`, `changeQuantity()`, `removeFromBag()`, `showBag()` |

Script order matters: `config.js`, `api.js`, `main.js`, `wishlist.js`, `cart.js`, then the page file.

## API Status

| Endpoint | Status |
|---|---|
| Search Products | Connected |
| Search Suggestions | Not connected (suggestions use already loaded products) |
| Product Description | Not connected |
| Country Codes | Not connected |
| Similar Products | Not connected (similar items come from loaded products) |
| Product Review Summary | Not connected |
| Categories | Not connected (categories come from product category codes) |
| New Arrivals | Not connected (uses the `newArrival` flag in search results) |

The default search word is `jacket`, so the home page, categories and new arrivals show jacket results until the other endpoints are connected.

## Troubleshooting

Press **F12** and open the **Console** to see errors.

| Message | Meaning | Fix |
|---|---|---|
| `429` | Too many requests: your plan limit is used up | Wait for the reset, upgrade, or refresh less |
| `404` | The host and paths do not belong to the same API | Copy both from the same API's code snippet |
| `401` or `403` | Wrong key, or not subscribed | Check `API_KEY` and your subscription |
| `Please fill in config.js` | A `PASTE_` placeholder is still there | Fill in `config.js` |
| Empty Shop page | The request failed | Read the Console message above |

## Security Warning

Anything in frontend JavaScript can be read by visitors, **including your API key**.

- Use this setup only on your own computer for learning.
- Never upload `config.js` with a real key to GitHub or share it.
- If a key is exposed, generate a new one on RapidAPI and delete the old one.
- For a public website, keep the key on a backend server (a proxy) and have the frontend call that instead.

## Known Limitations

- Only Search Products is connected so far.
- Category names come from H&M category codes (for example `jacketscoats`).
- Product sizes, stock and reviews are not shown, because they are not in the search response.
- Checkout is a demo and takes no payment.
- The free API plan has a request limit.

## Future Improvements

- Connect the remaining endpoints (Categories, New Arrivals, Product Description, Similar Products, Reviews)
- Add proper category names
- Add a backend proxy to protect the API key
- Add loading and error messages on every page

SCREENSHORT :
<img width="1896" height="912" alt="image" src="https://github.com/user-attachments/assets/c9992f37-1045-4983-a685-e6459e7487a2" />
<img width="1897" height="906" alt="image" src="https://github.com/user-attachments/assets/e6e6423d-409f-468f-b6c0-7b11a97a5853" />
<img width="1917" height="900" alt="image" src="https://github.com/user-attachments/assets/3dff1948-f9e2-42a3-bf61-f7322039b436" />
<img width="1907" height="911" alt="image" src="https://github.com/user-attachments/assets/242a2dc7-b283-496b-88ee-0bd53c91fb7a" />
<img width="1900" height="920" alt="image" src="https://github.com/user-attachments/assets/5097014b-bcca-493a-8b2b-ffb6c56c01fa" />
<img width="1917" height="902" alt="image" src="https://github.com/user-attachments/assets/afb79a56-e77a-4201-b10b-67f187f9fe96" />

video :
url :- https://drive.google.com/drive/folders/14nihq4ZcOGo5MVFbZXhlcXpcjLknRRFp?usp=sharing
