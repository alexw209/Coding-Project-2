// Step 3: Define fetch products
function fetchProductsThen() {
    fetch("https://www.course-api.com/javascript-store-products")
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(products => {
            console.log("--- All Products ---");
            products.forEach(product => {
                console.log(product.fields.name);
            });
        })
        .catch(error => {
            console.error("Error fetching products:", error);
        });
}

// Step 4: Fetch products using async/await
async function fetchProductsAsync() {
    try {
        const response = await fetch("https://www.course-api.com/javascript-store-products");
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        handleError(error);
    }
}

// Step 5: Display products
function displayProducts(products) {
    const container = document.getElementById("product-container");
    container.innerHTML = "";
    const productsToShow = products.slice(0, 5);
    
    productsToShow.forEach(product => {
        const {name, price, image} = product.fields;
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${image[0].url}" alt="${name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${name}</h3>
                <p class="product-price">$${(price / 100).toFixed(2)}</p>
            </div>
        `;
        
        container.appendChild(card);
    });
}

fetchProductsThen();
fetchProductsAsync();