async function renderProduct() {
    try {
        // We gebruiken hier de gratis en fake jsonplaceholder API om te testen
        const result = await fetch("./data/product.json")

        // Via de json() methode kunnen we de data omzetten naar een JavaScript object
        const producten = await result.json();

        const productContainer = document.getElementById('product-list');
        producten.forEach(product => productContainer.appendChild(createPost(product)));
    } catch (error) {
        const errorMessage = document.getElementById("error-message");
        errorMessage.textContent = "Error while loading products.";
        errorMessage.classList.remove("d-none"); // Zorgt ervoor dat de melding zichtbaar wordt
    }
    
}
renderProduct()

