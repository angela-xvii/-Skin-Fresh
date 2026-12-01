
// ==========================================
// SKIN FRESH - 100 PRODUCTS WITH IMAGES
// ==========================================

const categories = [
    {
        name: "Facial Cleanser",
        price: 199,
        images: [
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556228720-195a672e8a03",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1556228720-195a672e8a03",
            "photo-1598440947619-2c35fc9aa908"
        ],
        products: [
            "Gentle Facial Cleanser",
            "Hydrating Facial Wash",
            "Foaming Facial Cleanser",
            "Vitamin C Face Wash",
            "Tea Tree Facial Wash",
            "Gentle Milk Cleanser",
            "Refreshing Gel Cleanser",
            "Deep Clean Facial Wash",
            "Daily Face Cleanser",
            "Aloe Vera Facial Wash"
        ]
    },
    {
        name: "Face Moisturizer",
        price: 249,
        images: [
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03"
        ],
        products: [
            "Daily Hydrating Moisturizer",
            "Aloe Vera Face Cream",
            "Vitamin E Moisturizer",
            "Lightweight Face Cream",
            "Glow Face Moisturizer",
            "Water Gel Moisturizer",
            "Night Repair Cream",
            "Soft Skin Face Cream",
            "Daily Face Lotion",
            "Hydrating Day Cream"
        ]
    },
    {
        name: "Sunscreen",
        price: 299,
        images: [
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556228720-195a672e8a03",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1556228720-195a672e8a03",
            "photo-1598440947619-2c35fc9aa908"
        ],
        products: [
            "Daily Sun Protection",
            "Lightweight Sunscreen",
            "Matte Finish Sunscreen",
            "Hydrating Sun Cream",
            "Sun Protection Lotion",
            "Daily Face Sunscreen",
            "Sun Defense Gel",
            "Aloe Sun Protection",
            "UV Protection Cream",
            "Gentle Sunscreen Lotion"
        ]
    },
    {
        name: "Face Serum",
        price: 279,
        images: [
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1556228720-195a672e8a03",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1556228720-195a672e8a03"
        ],
        products: [
            "Vitamin C Face Serum",
            "Niacinamide Serum",
            "Hyaluronic Acid Serum",
            "Hydrating Face Serum",
            "Glow Booster Serum",
            "Vitamin E Serum",
            "Aloe Vera Serum",
            "Daily Repair Serum",
            "Skin Care Serum",
            "Brightening Face Serum"
        ]
    },
    {
        name: "Body Lotion",
        price: 229,
        images: [
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1556228720-195a672e8a03",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1598440947619-2c35fc9aa908"
        ],
        products: [
            "Daily Body Lotion",
            "Vitamin E Body Lotion",
            "Aloe Vera Body Lotion",
            "Moisturizing Body Lotion",
            "Refreshing Body Lotion",
            "Shea Butter Body Lotion",
            "Hydrating Body Milk",
            "Silky Smooth Lotion",
            "Cocoa Butter Lotion",
            "Soft Skin Body Lotion"
        ]
    },
    {
        name: "Body Wash and Soap",
        price: 149,
        images: [
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1601049541289-9b1b7bbbfe19"
        ],
        products: [
            "Refreshing Body Wash",
            "Aloe Vera Bath Soap",
            "Moisturizing Body Wash",
            "Milk Bath Soap",
            "Gentle Cleansing Bar",
            "Floral Body Wash",
            "Vitamin E Bath Soap",
            "Daily Shower Gel",
            "Creamy Body Wash",
            "Gentle Body Soap"
        ]
    },
    {
        name: "Lip Care",
        price: 99,
        images: [
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556228720-195a672e8a03",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556228720-195a672e8a03"
        ],
        products: [
            "Strawberry Lip Balm",
            "Moisturizing Lip Balm",
            "Clear Lip Treatment",
            "Honey Lip Balm",
            "Vitamin E Lip Care",
            "Cherry Lip Balm",
            "Daily Lip Moisturizer",
            "Soft Lips Treatment",
            "Coconut Lip Balm",
            "Hydrating Lip Mask"
        ]
    },
    {
        name: "Eye Care",
        price: 189,
        images: [
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03"
        ],
        products: [
            "Hydrating Eye Cream",
            "Under Eye Gel",
            "Cooling Eye Patches",
            "Vitamin C Eye Cream",
            "Moisturizing Eye Gel",
            "Daily Eye Treatment",
            "Refreshing Eye Mask",
            "Eye Care Serum",
            "Hydrating Eye Mask",
            "Gentle Eye Cream"
        ]
    },
    {
        name: "Body Scrub",
        price: 179,
        images: [
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03"
        ],
        products: [
            "Coffee Body Scrub",
            "Sugar Body Scrub",
            "Coconut Body Scrub",
            "Strawberry Body Scrub",
            "Vanilla Body Scrub",
            "Gentle Exfoliating Scrub",
            "Refreshing Body Polish",
            "Aloe Body Scrub",
            "Honey Body Scrub",
            "Daily Body Exfoliator"
        ]
    },
    {
        name: "Body Care Extras",
        price: 129,
        images: [
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03",
            "photo-1598440947619-2c35fc9aa908",
            "photo-1570172619644-dfd03ed5d881",
            "photo-1608248543803-ba4f8c70ae0b",
            "photo-1556229010-6c3f2c9ca5f8",
            "photo-1601049541289-9b1b7bbbfe19",
            "photo-1556228720-195a672e8a03"
        ],
        products: [
            "Hand Cream",
            "Foot Moisturizing Cream",
            "Body Butter",
            "Petroleum Jelly",
            "Refreshing Hand Lotion",
            "Cuticle Care Oil",
            "Gentle Hand Wash",
            "Body Mist",
            "Moisturizing Foot Lotion",
            "Daily Personal Care Cream"
        ]
    }
];

// ==========================================
// GENERATE 100 PRODUCTS
// ==========================================

const products = [];

categories.forEach((category, categoryIndex) => {

    category.products.forEach((productName, productIndex) => {

        const imageID = category.images[productIndex];

        products.push({
            id: products.length + 1,
            name: productName,
            category: category.name,
            price: category.price + (productIndex * 10),

            image:
                `https://images.unsplash.com/${imageID}?auto=format&fit=crop&w=600&q=80`
        });

    });

});

// ==========================================
// GET HTML ELEMENTS
// ==========================================

const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchInput");

const cartCountDisplay =
    document.getElementById("cartCount");

const noResults =
    document.getElementById("noResults");

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList) {

    productContainer.innerHTML = "";

    noResults.classList.toggle(
        "d-none",
        productList.length !== 0
    );

    productList.forEach(product => {

        const productHTML = `

            <div class="col-6 col-md-4 col-lg-3">

                <div class="product-card">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='https://placehold.co/600x450/f6e3ea/70485a?text=Skin+Fresh';"
                    >

                    <div class="product-info">

                        <p class="product-category">
                            ${product.category}
                        </p>

                        <h5>${product.name}</h5>

                        <p class="product-price">
                            ₱${product.price.toFixed(2)}
                        </p>

                        <div class="product-buttons">

                            <button
                                class="btn btn-details"
                                onclick="viewDetails(${product.id})">
                                View Details
                            </button>

                            <button
                                class="btn btn-cart"
                                onclick="addToCart(${product.id})">
                                🛒 Add to Cart
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        `;

        productContainer.insertAdjacentHTML(
            "beforeend",
            productHTML
        );

    });

}

// ==========================================
// SEARCH PRODUCTS
// ==========================================

searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        return (
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText)
        );

    });

    displayProducts(filteredProducts);

});

// ==========================================
// VIEW DETAILS
// ==========================================

function viewDetails(productID) {

    const product = products.find(
        item => item.id === productID
    );

    if (!product) return;

    alert(
        "SKIN FRESH - PRODUCT DETAILS\n\n" +
        "Product: " + product.name + "\n" +
        "Category: " + product.category + "\n" +
        "Price: ₱" + product.price.toFixed(2)
    );

}

// ==========================================
// ADD TO CART
// ==========================================

let cartCount = 0;

let cartItems = [];

function addToCart(productID) {

    const product = products.find(
        item => item.id === productID
    );

    if (!product) return;

    cartItems.push(product);

    cartCount++;

    cartCountDisplay.textContent = cartCount;

    alert(product.name + " has been added to your cart!");

}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayProducts(products);

console.log("SKIN FRESH WEBSITE");
console.log("Total Products:", products.length);
console.log("Total Categories:", categories.length);

if (products.length === 100) {
    console.log("SUCCESS: 100 products generated!");
}
