 const searchIcon = document.getElementById("searchIcon");
  const searchInput = document.getElementById("searchInput");
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  let count = 0;
  const cart = {};

  // Toggle search 
  searchIcon.addEventListener("click", () => {
    searchInput.classList.toggle("show");
    searchInput.focus();
    filterProducts();
  });

  searchInput.addEventListener("input", filterProducts);

  function filterProducts() {
    const filter = searchInput.value.toLowerCase();
    document.querySelectorAll(".card").forEach(card => {
      const productName = card.querySelector(".card-title").textContent.toLowerCase();
      card.parentElement.style.display = productName.includes(filter) ? "block" : "none";
    });
  }

  // Add to cart 
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      const productName = card.querySelector(".card-title").textContent;

      count++;
      cartCount.textContent = count;

      if (cart[productName]) {
        cart[productName].quantity++;
        cart[productName].element.textContent = `${productName} x${cart[productName].quantity}`;
      } else {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = productName;
        cartItems.appendChild(li);
        cart[productName] = { element: li, quantity: 1 };
      }
    });
  });

  document.getElementById("loginForm").addEventListener("submit", e => e.preventDefault());
  document.getElementById("registerForm").addEventListener("submit", e => e.preventDefault());