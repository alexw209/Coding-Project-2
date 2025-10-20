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