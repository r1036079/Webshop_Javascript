async function renderProduct() {
  try {
    // Data inladen
    const result = await fetch("./data/products.json");
    const { products: producten } = await result.json();

    // Filters tonen na succesvolle fetch
    document.getElementById("filter-buttons").classList.remove("d-none");

    // Producten en filters tonen + filters instellen
    displayProducts(producten);
    setupFilters(producten);
  } catch (error) {
    const errorMessage = document.getElementById("error-message");
    errorMessage.textContent = "Error while loading products.";
    errorMessage.classList.remove("d-none"); // Zorgt ervoor dat de melding zichtbaar wordt

    document.getElementById("filter-buttons").classList.add("d-none");
  }
}

// Functie om producten weer te geven
function displayProducts(producten) {
  const productContainer = document.getElementById("product-list");
  productContainer.innerHTML = "";

  producten.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("col");

    productCard.innerHTML = `
      <div class="card mb-3">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">
            ${product.name} <span class="badge bg-dark">€${product.price}</span>
          </h5>
          <p class="card-text">${product.description}</p>
        </div>
      </div>
    `;

    // "Add to cart" button maken
    const addToCartBtn = document.createElement("button");
    addToCartBtn.classList.add("btn", "btn-dark");
    addToCartBtn.textContent = "Add to cart";
    addToCartBtn.addEventListener("click", () => {
      addToCart(product);
    });

    // Button toevoegen aan card-body
    productCard.querySelector(".card-body").appendChild(addToCartBtn);

    // ProductCard toevoegen aan container
    productContainer.appendChild(productCard);
  });
}

// Functie om filters in te stellen
function setupFilters(producten) {
  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.getAttribute("data-category");
      if (category === "all") {
        displayProducts(producten);
      } else {
        const filteredProducts = producten.filter(
          (product) => product.category === category
        );
        displayProducts(filteredProducts);
      }
    });
  });
}

let cart = [];

// Product aan winkelwagen toevoegen
function addToCart(product) {
  // Check of het product al in de cart zit
  const existingItem = cart.find((item) => item.id === product.id);
  if (existingItem) {
    // Verhoog aantal
    existingItem.quantity++;
  } else {
    // Nieuw item toevoegen met quantity 1
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
}

// Item uit de winkelwagen verwijderen
function removeFromCart(productId) {
  // Zoek het item in de winkelwagen
  const itemIndex = cart.findIndex((item) => item.id === productId);

  if (itemIndex !== -1) {
    // Als er meer dan 1 stuks van het product in de cart zitten, verlaag dan de quantity
    if (cart[itemIndex].quantity > 1) {
      cart[itemIndex].quantity--;
    } else {
      // Als het maar 1 is, verwijder het product volledig uit de cart
      cart.splice(itemIndex, 1);
    }
  }
  updateCartUI();
}

// Winkelwagen UI updaten
function updateCartUI() {
  // Cart-teller bijwerken
  const cartCounter = document.getElementById("cart-counter");
  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  cartCounter.textContent = totalItems;

  // Dropdown-menu selecteren
  const dropdownMenu = document.querySelector(".dropdown-menu");
  dropdownMenu.innerHTML = ""; // Leegmaken

  if (cart.length === 0) {
    // Als de cart leeg is
    const emptyItem = document.createElement("li");
    emptyItem.innerHTML = `<a class="dropdown-item" href="#">No products found</a>`;
    dropdownMenu.appendChild(emptyItem);
    return;
  }

  // Anders: winkelwagenitems tonen
  let totalPrice = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;

    const li = document.createElement("li");
    li.classList.add(
      "dropdown-item",
      "d-flex",
      "justify-content-between",
      "align-items-center"
    );
    li.innerHTML = `
        <div class="d-flex justify-content-between align-items-center w-100">
            <span>${item.name} x${item.quantity} - <strong>€${item.price}</strong></span>
            <button class="btn btn-danger btn-sm ms-2">Verwijderen</button>
        </div>
      `;

    // Klik op verwijderknop
    li.querySelector("button").addEventListener("click", () => {
      removeFromCart(item.id);
    });

    dropdownMenu.appendChild(li);
  });

  // Scheidingslijn boven de checkout
  const divider = document.createElement("li");
  divider.innerHTML = '<hr class="dropdown-divider">';
  dropdownMenu.appendChild(divider);

  // Totale prijs weergeven
  const checkoutItem = document.createElement("li");
  checkoutItem.className = "dropdown-item d-flex justify-content-between";
  checkoutItem.innerHTML = `
    <span>Check out:</span>
    <span><strong>€${totalPrice}</strong></span>
  `;

  // Event listener: bij klikken wordt handleCheckout() uitgevoerd
  checkoutItem.addEventListener("click", handleCheckout);
  dropdownMenu.appendChild(checkoutItem);
}

function handleCheckout() {
  // Meldingsvenster
  alert("Thank you fot your purschase!");

  // Cart leegmaken
  cart = [];

  // UI opnieuw bijwerken
  updateCartUI();
}

renderProduct();
