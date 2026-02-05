const cartItemsEl = document.getElementById("cartItems");
const emptyCartEl = document.getElementById("emptyCart");
const cartContentEl = document.getElementById("cartContent");

const summaryItemsEl = document.getElementById("summaryItems");
const summarySubtotalEl = document.getElementById("summarySubtotal");
const summaryTaxEl = document.getElementById("summaryTax");
const summaryTotalEl = document.getElementById("summaryTotal");

function renderCartPage() {
  const cart = getCart();

  // Empty cart state
  if (cart.length === 0) {
    cartContentEl.classList.add("hidden");
    emptyCartEl.classList.remove("hidden");
    return;
  }

  emptyCartEl.classList.add("hidden");
  cartContentEl.classList.remove("hidden");

  cartItemsEl.innerHTML = "";

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;

    cartItemsEl.innerHTML += `
      <div class="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row sm:items-center gap-4">

        <!-- Image -->
        <div class="text-4xl sm:w-16 text-center">
          ${item.image}
        </div>

        <!-- Info -->
        <div class="flex-1">
          <h3 class="font-semibold">${item.name}</h3>
          <p class="text-sm text-gray-500">$${item.price}</p>
        </div>

        <!-- Quantity Controls -->
        <div class="flex items-center gap-2">
          <button
            class="px-3 py-1 border rounded"
            aria-label="Decrease quantity"
            onclick="updateQuantity('${item.id}', ${item.quantity - 1}); renderCartPage();"
          >−</button>

          <input
            type="number"
            min="1"
            value="${item.quantity}"
            class="w-14 text-center border rounded"
            onchange="updateQuantity('${item.id}', this.value); renderCartPage();"
          />

          <button
            class="px-3 py-1 border rounded"
            aria-label="Increase quantity"
            onclick="updateQuantity('${item.id}', ${item.quantity + 1}); renderCartPage();"
          >+</button>
        </div>

        <!-- Subtotal -->
        <div class="font-semibold w-20 text-right">
          $${subtotal.toFixed(2)}
        </div>

        <!-- Remove -->
        <button
          class="text-red-600 hover:underline"
          aria-label="Remove item"
          onclick="removeFromCart('${item.id}'); renderCartPage();"
        >
          Remove
        </button>
      </div>
    `;
  });

  // Summary calculation
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = getCartTotal();
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  summaryItemsEl.textContent = totalItems;
  summarySubtotalEl.textContent = subtotal.toFixed(2);
  summaryTaxEl.textContent = tax.toFixed(2);
  summaryTotalEl.textContent = total.toFixed(2);
}

// Initial render
renderCartPage();
