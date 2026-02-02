export function renderProducts(products, onAdd) {
  const container = document.getElementById("products");

  container.innerHTML = products.map(product => `
    <div class="product">
      <img src="${product.image}" />
      <h4>${product.title}</h4>
      <p>₹${product.price}</p>
      <button data-id="${product.id}">Add to Cart</button>
    </div>
  `).join("");

  container.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") {
      const id = Number(e.target.dataset.id);
      onAdd(id);
    }
  });
}

export function renderCart(cart, onRemove) {
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  const countEl = document.getElementById("cart-count");

  list.innerHTML = cart.get().map(item => `
    <li>
      ${item.title.slice(0, 20)} - ₹${item.price}
      <button data-id="${item.id}">❌</button>
    </li>
  `).join("");

  totalEl.textContent = `Total: ₹${cart.total().toFixed(2)}`;
  countEl.textContent = `Cart: ${cart.count()}`;

  list.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") {
      onRemove(Number(e.target.dataset.id));
    }
  });
}
