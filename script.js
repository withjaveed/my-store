// ================= Add to Cart =================
function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if item already exists
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showSnackbar(`${name} added to cart!`);
}

// ================= Update Cart Count =================
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Header count
  const headerCount = document.getElementById("cart-count");
  if (headerCount) headerCount.textContent = totalItems;

  // Floating cart count
  const floatingCount = document.getElementById("floating-cart-count");
  if (floatingCount) floatingCount.textContent = totalItems;
}

// ================= Snackbar Notification =================
function showSnackbar(message) {
  const snackbar = document.getElementById("snackbar");
  if (!snackbar) return;

  snackbar.textContent = message;
  snackbar.className = "show";

  setTimeout(() => {
    snackbar.className = snackbar.className.replace("show", "");
  }, 3000);
}

// ================= Cart Page =================
function renderCartItems() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItemsContainer = document.getElementById("cart-items");
  const totalPriceElem = document.getElementById("total-price");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (!cartItemsContainer || !totalPriceElem) return;

  cartItemsContainer.innerHTML = ""; // Clear previous

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    if (totalPriceElem) totalPriceElem.textContent = "0.00";
    if (checkoutBtn) checkoutBtn.disabled = true;
    updateCartCount();
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";

    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="item-details">
        <h4>${item.name}</h4>
        <p>₹${item.price} x ${item.quantity} = ₹${item.price * item.quantity}</p>
        <div class="cart-controls">
          <button onclick="changeQuantity(${index}, -1)">-</button>
          <button onclick="changeQuantity(${index}, 1)">+</button>
          <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;

    cartItemsContainer.appendChild(itemDiv);
  });

  if (totalPriceElem) totalPriceElem.textContent = total.toFixed(2);
  if (checkoutBtn) checkoutBtn.disabled = total === 0;

  updateCartCount();
}

// ================= Change Quantity =================
function changeQuantity(index, delta) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart[index]) return;

  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartItems();
}

// ================= Remove Item =================
function removeItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartItems();
  showSnackbar("Item removed from cart");
}

// ================= Checkout Form =================
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCartItems();

  const form = document.getElementById("checkout-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      localStorage.removeItem("cart");
      updateCartCount();
      showSnackbar("Order placed successfully!");
      setTimeout(() => window.location.href = "index.html", 2000);
    });
  }
});
