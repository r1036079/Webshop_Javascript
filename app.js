async function renderProduct() {
    try {
        // We gebruiken hier de gratis en fake jsonplaceholder API om te testen
        const result = await fetch("./data/products.json")

        // Via de json() methode kunnen we de data omzetten naar een JavaScript object
        const {products: producten} = await result.json();


        // Selecteer de container waar de producten komen
        const productContainer = document.getElementById('product-list');

        // Leeg de container voor herladen van de producten
        productContainer.innerHTML = ""

        // Itereer door de producten en maak Bootstrap Cards
        producten.forEach(product => {
            const productCard = `
                <div class="col">
                    <div class="card h-100">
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
        })
    } catch (error) {
        console.log(error)
        const errorMessage = document.getElementById("error-message");
        errorMessage.textContent = "Error while loading products.";
        errorMessage.classList.remove("d-none"); // Zorgt ervoor dat de melding zichtbaar wordt
    }
    
}
renderProduct()
