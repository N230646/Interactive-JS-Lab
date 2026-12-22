
// GLOBAL VARIABLES
const canteenName = "RGUKT Canteen";
const gstRate = 0.05;

let cart = [];
let customerName = "";


// MODULE 1: VARIABLES AND SCOPE

function exploreVariables() {

    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    // Global scope
    const message = canteenName;

    // Function scope
    function calculateBill() {
        let total = price * quantity;
        console.log("Function Scope:", total);
    }

    // Block scope
    if (true) {
        let discount = 20;
        const gst = 5;

        console.log("Block Scope:", discount, gst);
    }

    // Lexical scope
    function displayCart() {
        let total = 500;

        function displayTotal() {
            console.log("Lexical Scope:", total);
        }

        displayTotal();
    }

    calculateBill();
    displayCart();

    document.getElementById("variableResult").innerHTML =
        "Canteen: " + message +
        "<br>Food: " + foodItem +
        "<br>Quantity: " + quantity +
        "<br>Price: ₹" + price;

    console.log("var:", foodItem);
    console.log("let:", quantity);
    console.log("const:", price);
}


// MODULE 2: FUNCTIONS

// Function Declaration
function functionDeclaration() {
    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    let result = calculateTotal(100, 2);

    document.getElementById("functionResult").innerHTML =
        "Function Declaration: ₹" + result;
}

// Function Expression
function functionExpression() {
    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    let result = calculateGST(500);

    document.getElementById("functionResult").innerHTML =
        "Function Expression GST: ₹" + result;
}

// Arrow Function
function arrowFunction() {
    const calculateDiscount = (amount) => amount * 0.10;

    let result = calculateDiscount(500);

    document.getElementById("functionResult").innerHTML =
        "Arrow Function Discount: ₹" + result;
}

// Anonymous Function
function anonymousFunction() {
    document.getElementById("functionResult").innerHTML =
        "Anonymous Function executed!";

    console.log("Anonymous Function executed");
}

// IIFE
function iifeFunction() {
    (function() {
        document.getElementById("functionResult").innerHTML =
            "Canteen Application Initialized!";
    })();
}


// MODULE 3: EVENTS

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    document.getElementById("eventResult").innerHTML =
        "Mouse Click Event Occurred!";
});

mouseBtn.addEventListener("dblclick", function() {
    alert("Double Click Event!");
});

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.background = "green";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.background = "#263b80";
});

document.getElementById("searchInput")
.addEventListener("input", function() {

    document.getElementById("eventResult").innerHTML =
        "Searching: " + this.value;

});

document.addEventListener("keydown", function(event) {
    document.getElementById("keyboardResult").innerHTML =
        "Key Pressed: " + event.key;
});

document.getElementById("testForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("eventResult").innerHTML =
        "Form submitted successfully!";
});

const customerInput = document.getElementById("customerInput");

customerInput.addEventListener("focus", function() {
    customerInput.style.background = "#fff3cd";
});

customerInput.addEventListener("blur", function() {
    customerInput.style.background = "white";
});


// MODULE 4: EVENT TRIGGERS

const cartBtn = document.getElementById("cartBtn");

function sampleClick() {
    document.getElementById("triggerResult").innerHTML =
        "Sample Item Added!";
}

cartBtn.addEventListener("click", sampleClick);

// Programmatically trigger click()
function autoAdd() {
    cartBtn.click();
}

// removeEventListener()
function removeEvent() {
    cartBtn.removeEventListener("click", sampleClick);

    document.getElementById("triggerResult").innerHTML =
        "Event Listener Removed!";
}

// dispatchEvent()
document.getElementById("cart")
.addEventListener("itemAdded", function() {
    document.getElementById("triggerResult").innerHTML =
        "Custom Cart Update Event Triggered!";
});

function generateCustomEvent() {
    const event = new Event("itemAdded");

    document.getElementById("cart").dispatchEvent(event);
}

// Custom Event
document.addEventListener("orderPlaced", function(event) {
    console.log("Order ID:", event.detail.orderId);
    console.log("Status:", event.detail.status);
});


// MODULE 5: POPUP BOXES

function showAlert() {
    alert("Welcome to Campus Canteen!");
}

function confirmOrder() {
    let result = confirm("Do you want to place the order?");

    if (result) {
        document.getElementById("popupResult").innerHTML =
            "Order Confirmed!";
    } else {
        document.getElementById("popupResult").innerHTML =
            "Order Cancelled!";
    }
}

function getCustomerName() {
    customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("popupResult").innerHTML =
            "Welcome " + customerName + "!";
    }
}


// MODULE 6: FOOD MENU AND SHOPPING CART

const foods = [
    { name: "Veg Fried Rice", price: 80 },
    { name: "Chicken Biryani", price: 150 },
    { name: "Masala Dosa", price: 60 },
    { name: "Sandwich", price: 50 },
    { name: "Fresh Juice", price: 40 }
];

// Display Food Items
function displayFoods() {

    const foodMenu = document.getElementById("foodMenu");

    foodMenu.innerHTML = "";

    foods.forEach(function(food, index) {

        foodMenu.innerHTML += `
            <div class="food-card">
                <h3>${food.name}</h3>
                <p>Price: ₹${food.price}</p>
                <button onclick="addToCart(${index})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Function Declaration
function calculateSubtotal(price, quantity) {
    return price * quantity;
}

// Add Food to Cart
function addToCart(index) {

    const food = foods[index];

    const existingItem = cart.find(
        item => item.name === food.name
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    displayCart();

    const cartEvent = new CustomEvent("itemAdded", {
        detail: { item: food.name }
    });

    document.getElementById("cart").dispatchEvent(cartEvent);
}


// Display Shopping Cart
function displayCart() {

    const cartDiv = document.getElementById("cart");

    cartDiv.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        let subtotal = calculateSubtotal(
            item.price,
            item.quantity
        );

        total += subtotal;

        cartDiv.innerHTML += `
            <div class="cart-item">
                <strong>${item.name}</strong>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ₹${subtotal}</p>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    // GST Calculation
    const calculateGST = function(amount) {
        return amount * gstRate;
    };

    // Discount using Arrow Function
    const calculateDiscount = amount => amount * 0.10;

    let gst = calculateGST(total);
    let discount = calculateDiscount(total);

    let finalTotal = total + gst - discount;

    document.getElementById("bill").innerHTML = `
        Total: ₹${total}<br>
        GST (5%): ₹${gst.toFixed(2)}<br>
        Discount (10%): ₹${discount.toFixed(2)}<br>
        <strong>Final Bill: ₹${finalTotal.toFixed(2)}</strong>
    `;
}


// Increase / Decrease Quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}


// Place Order
function placeOrder() {

    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    if (customerName === "") {
        customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Please enter your name!");
            customerName = "";
            return;
        }
    }

    let confirmation = confirm(
        "Hello " + customerName +
        ", do you want to confirm your order?"
    );

    if (confirmation) {

        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: 101,
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);

        alert("Order placed successfully! Thank you, " + customerName);

        cart = [];
        displayCart();

    } else {
        alert("Order Cancelled!");
    }
}


// IIFE - Initialize Application

(function() {
    console.log("Campus Canteen Application Initialized");

    displayFoods();
    displayCart();
})();
