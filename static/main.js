document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    const productContainer = document.getElementById("productContainer");
    const loadingText = document.getElementById("loadingText");

    async function fetchProducts(query = "") {
        loadingText.style.display = "block";
        productContainer.innerHTML = "";

        try {
            const res = await fetch(`/api/products?q=${encodeURIComponent(query)}`);
            const products = await res.json();

            if (products.length === 0) {
                productContainer.innerHTML = `<div class="col-12"><p class="text-muted">No products found.</p></div>`;
            } else {
                productContainer.innerHTML = products.map(productToCard).join('');
            }
        } catch (err) {
            productContainer.innerHTML = `<div class="col-12"><p class="text-danger">Error fetching products.</p></div>`;
        } finally {
            loadingText.style.display = "none";
        }
    }

    function productToCard(product) {
        return `
            <div class="col-md-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">${product.name}</h5>
                        <h6 class="card-subtitle mb-2 text-muted">${product.price}</h6>
                        <p class="card-text">${product.desc}</p>
                    </div>
                </div>
            </div>
        `;
    }

    
    fetchProducts();

    
    let debounceTimeout;
    searchInput.addEventListener("input", () => {
        clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(() => {
            fetchProducts(searchInput.value);
        }, 300);
    });
});
