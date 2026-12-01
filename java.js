
// ==============================
// CARA SHOPPING CART
// ==============================

let carts = document.querySelectorAll(".cart");

let products = [
    { name: "T-Shirts", tag: "q1", price: 40, inCart: 0 },
    { name: "Hoody", tag: "r1", price: 40, inCart: 0 },
    { name: "Shirts", tag: "s1", price: 40, inCart: 0 },
    { name: "Full-Arms Shirts", tag: "t1", price: 40, inCart: 0 },
    { name: "Chid-Animated T-Shirts", tag: "u1", price: 40, inCart: 0 },
    { name: "Girls T-Shirts", tag: "v1", price: 40, inCart: 0 },
    { name: "Mockup T-Shirts", tag: "w1", price: 40, inCart: 0 },
    { name: "TIR-Blend T-Shirts", tag: "x1", price: 40, inCart: 0 },
    { name: "Jeans Short Pant's", tag: "y1", price: 40, inCart: 0 },
    { name: "Girl's Jinns Pant", tag: "z1", price: 40, inCart: 0 },
    { name: "Shoe's", tag: "as1", price: 40, inCart: 0 },
    { name: "Boys Jeans Pant", tag: "op1", price: 40, inCart: 0 }
];

// Get cart data
function getCart() {
    return JSON.parse(localStorage.getItem("productsInCart")) || {};
}

// Save cart data
function saveCart(cartItems) {
    localStorage.setItem(
        "productsInCart",
        JSON.stringify(cartItems)
    );

    let totalItems = Object.values(cartItems).reduce(
        (sum, item) => sum + item.inCart, 0
    );

    let totalCost = Object.values(cartItems).reduce(
        (sum, item) => sum + item.inCart * item.price, 0
    );

    localStorage.setItem("cartNumbers", totalItems);
    localStorage.setItem("totalCost", totalCost);
}

// Add to cart
function cartNumbers(product) {
    let cartItems = getCart();

    if (cartItems[product.tag]) {
        cartItems[product.tag].inCart++;
    } else {
        cartItems[product.tag] = {
            ...product,
            inCart: 1
        };
    }

    saveCart(cartItems);
    displayCart();
}

// Add to cart buttons
carts.forEach((cart, index) => {
    cart.addEventListener("click", () => {
        if (!products[index]) return;

        cartNumbers(products[index]);
    });
});

// Update cart badge
function onLoadNumbers() {
    let productNumbers = localStorage.getItem("cartNumbers") || 0;

    document.querySelectorAll(".cart-count").forEach(badge => {
        badge.textContent = productNumbers;
    });
}

// Display cart products
function displayCart() {

    let cartItems = getCart();

    let proCart = document.querySelector("#ali");
    let proCartIn = document.querySelector("#ali2");

    let total = Object.values(cartItems).reduce(
        (sum, item) => sum + item.price * item.inCart, 0
    );

    if (proCart) {

        if (Object.keys(cartItems).length === 0) {

            proCart.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-cart">
                        <i class="far fa-shopping-bag"></i>
                        <h3>Your Cart Is Empty!</h3>
                        <p>You haven't added any products yet.</p>
                        <a href="shop.html">Continue Shopping</a>
                    </td>
                </tr>
            `;

        } else {

            proCart.innerHTML = Object.values(cartItems).map(item => `
                <tr data-tag="${item.tag}">

                    <td>
                        <i class="fal fa-times-circle moves"
                           title="Remove Product"></i>
                    </td>

                    <td>
                        <img src="img/products/${item.tag}.jpg"
                             alt="${item.name}">
                    </td>

                    <td>${item.name}</td>

                    <td>$${item.price.toFixed(2)}</td>

                    <td>
                        <button type="button" class="minus">
                            <i class="fal fa-minus"></i>
                        </button>

                        <input
                            type="number"
                            min="1"
                            value="${item.inCart}"
                            class="probox"
                        >

                        <button type="button" class="plus">
                            <i class="fal fa-plus"></i>
                        </button>
                    </td>

                    <td>
                        $${(item.price * item.inCart).toFixed(2)}
                    </td>

                </tr>
            `).join("");
        }
    }

    // Cart subtotal
    if (proCartIn) {

        proCartIn.innerHTML = `
            <tr>
                <td>Cart Subtotal</td>
                <td>$${total.toFixed(2)}</td>
            </tr>

            <tr>
                <td>Shipping</td>
                <td>Free</td>
            </tr>

            <tr>
                <td>Total</td>
                <td>$${total.toFixed(2)}</td>
            </tr>
        `;
    }

    onLoadNumbers();
}

// Remove, Plus and Minus
let proCart = document.querySelector("#ali");

if (proCart) {

    proCart.addEventListener("click", function(e) {

        let row = e.target.closest("tr");

        if (!row) return;

        let tag = row.dataset.tag;

        if (!tag) return;

        let cartItems = getCart();

        if (!cartItems[tag]) return;

        if (e.target.closest(".moves")) {

            delete cartItems[tag];

        } else if (e.target.closest(".plus")) {

            cartItems[tag].inCart++;

        } else if (e.target.closest(".minus")) {

            cartItems[tag].inCart--;

            if (cartItems[tag].inCart <= 0) {
                delete cartItems[tag];
            }

        } else {
            return;
        }

        saveCart(cartItems);
        displayCart();
    });

    // Direct quantity input
    proCart.addEventListener("change", function(e) {

        if (!e.target.classList.contains("probox")) return;

        let row = e.target.closest("tr");
        if (!row) return;

        let tag = row.dataset.tag;
        let cartItems = getCart();

        if (!cartItems[tag]) return;

        let quantity = parseInt(e.target.value);

        if (!Number.isInteger(quantity) || quantity < 1) {
            quantity = 1;
        }

        cartItems[tag].inCart = quantity;

        saveCart(cartItems);
        displayCart();
    });
}

// Initial Load
onLoadNumbers();
displayCart();
