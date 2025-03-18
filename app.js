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

        document.getElementById("filter-buttons").classList.add("d-none")
    }
    
}

// Functie om producten in de UI weer te geven
function displayProducts(producten) {
    const productContainer = document.getElementById('product-list');
    productContainer.innerHTML = "";

    producten.forEach(product => {
        const productCard = `
            <div class="col">
                <div class="card mb-3">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <div class="card-body">
                        <h5 class="card-title">${product.name} <span class="badge bg-dark">€${product.price}</span></h5>
                        <p class="card-text">${product.description}</p>
                        <button class="btn btn-dark">Add to cart</button>
                    </div>
                </div>
            </div>
        `;
        productContainer.innerHTML += productCard;
    });
}


// Functie om filters in te stellen
function setupFilters(producten) {
    document.querySelectorAll(".filter-btn").forEach(button => {
        button.addEventListener("click", () => {
            const category = button.getAttribute("data-category");
            if (category === "all") {
                displayProducts(producten);
            } else {
                const filteredProducts = producten.filter(product => product.category === category);
                displayProducts(filteredProducts);
            }
        });
    });
}

renderProduct()
