const canteenName = "Campus Canteen"; // global scope, fixed application setting
const gstRate = 0.05;                 // const: cannot be reassigned
let cartItems = [];                   // let: cart can be updated
var labVersion = "WT Lab Task 03";    // var: function/global scoped

function displayCanteenName() {
  const message = `Welcome to ${canteenName}`;
  return message; // function scope example
}

function demonstrateScope() {
  let output = [];
  output.push(`Global variable (const): ${canteenName}`);
  output.push(`Global variable (var): ${labVersion}`);

  function outerCartFunction() {
    let lexicalTotal = 500;
    function innerDisplayFunction() {
      output.push(`Lexical scope: inner function can access outer value ${lexicalTotal}`);
    }
    innerDisplayFunction();
  }
  outerCartFunction();

  if (true) {
    let blockDiscount = 50;
    const blockGST = 5;
    output.push(`Block scope inside if: discount = ${blockDiscount}, GST = ${blockGST}`);
  }

  function functionScopeExample() {
    var temporaryBill = 250;
    let temporaryQuantity = 2;
    const temporaryItem = "Veg Fried Rice";
    return `Function scope: ${temporaryItem}, quantity ${temporaryQuantity}, bill ₹${temporaryBill}`;
  }
  output.push(functionScopeExample());
  output.push("Open Developer Tools (F12) → Console to inspect console.log() output.");
  console.log("Variables and Scope:", { canteenName, gstRate, cartItems, labVersion });
  output.forEach(line => console.log(line));
  document.getElementById("scopeOutput").textContent = output.join("\n");
}

// MODULE 2: FUNCTIONS
// Function declaration (with parameters and return value)
function calculateTotal(price, quantity) {
  return price * quantity;
}

// Function expression
const calculateGST = function(amount) {
  return amount * gstRate;
};

// Arrow function
const calculateDiscount = (amount) => amount * 0.10;

// Function without parameters and without an explicit return value
function welcomeCustomer() {
  console.log("Welcome to Campus Canteen");
}

// Function with parameters and no explicit return value
function addToCartMessage(item, quantity) {
  console.log(`${item} added. Quantity: ${quantity}`);
}

// Anonymous function is used as a callback in addEventListener below.

// MODULE 3 + 4: FOOD DATA AND EVENT HANDLING
const foodItems = [
  { id: 1, name: "Veg Fried Rice", price: 80, emoji: "🍚" },
  { id: 2, name: "Chicken Biryani", price: 150, emoji: "🍗" },
  { id: 3, name: "Masala Dosa", price: 60, emoji: "🥞" },
  { id: 4, name: "Sandwich", price: 50, emoji: "🥪" },
  { id: 5, name: "Fresh Juice", price: 40, emoji: "🧃" }
];

function renderFoodMenu(items = foodItems) {
  const foodGrid = document.getElementById("foodGrid");
  foodGrid.innerHTML = "";
  if (items.length === 0) {
    foodGrid.innerHTML = '<p class="empty-cart">No food items found.</p>';
    return;
  }

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "food-card";
    card.innerHTML = `
      <div class="food-emoji">${item.emoji}</div>
      <h3>${item.name}</h3>
      <p>Freshly prepared and delicious</p>
      <div class="price">₹${item.price.toFixed(2)}</div>
      <button class="primary-btn add-food-btn" data-id="${item.id}">Add to Cart</button>
    `;
    // click event + anonymous callback function
    card.querySelector("button").addEventListener("click", function() {
      addItemToCart(item.id);
    });
    // mouseover and mouseout events
    card.addEventListener("mouseover", function() {
      card.style.backgroundColor = "#eafaff";
    });
    card.addEventListener("mouseout", function() {
      card.style.backgroundColor = "#fbfeff";
    });
    // dblclick event
    card.addEventListener("dblclick", function() {
      document.getElementById("orderMessage").textContent =
        `${item.name} costs ₹${item.price}. Click Add to Cart to order.`;
    });
    foodGrid.appendChild(card);
  });
}

function addItemToCart(itemId) {
  const selectedFood = foodItems.find(item => item.id === Number(itemId));
  if (!selectedFood) return;

  const existingItem = cartItems.find(item => item.id === selectedFood.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.push({ ...selectedFood, quantity: 1 });
  }

  addToCartMessage(selectedFood.name, 1);
  renderCart();

  // dispatchEvent(): programmatically dispatch a cart update event
  document.getElementById("cartItems").dispatchEvent(new Event("cartUpdated"));
  // CustomEvent(): notify other parts of the application with details
  document.dispatchEvent(new CustomEvent("itemAdded", {
    detail: { itemName: selectedFood.name, cartCount: getCartQuantity() }
  }));
}

function getCartQuantity() {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

function updateQuantity(itemId, change) {
  const item = cartItems.find(cartItem => cartItem.id === Number(itemId));
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    cartItems = cartItems.filter(cartItem => cartItem.id !== Number(itemId));
  }
  renderCart();
}

function removeCartItem(itemId) {
  cartItems = cartItems.filter(item => item.id !== Number(itemId));
  renderCart();
}

function renderCart() {
  const cartContainer = document.getElementById("cartItems");
  const count = getCartQuantity();
  document.getElementById("cartCount").textContent = `${count} item${count === 1 ? "" : "s"}`;

  if (cartItems.length === 0) {
    cartContainer.innerHTML = '<p class="empty-cart">Your cart is empty. Add food items to begin.</p>';
  } else {
    cartContainer.innerHTML = cartItems.map(item => `
      <div class="cart-row">
        <div><strong>${item.name}</strong><small>₹${item.price.toFixed(2)} each</small></div>
        <div class="quantity-controls">
          <label class="quantity-label">Qty
            <input class="quantity-input" type="number" min="1" step="1"
              value="${item.quantity}" data-id="${item.id}" aria-label="Quantity for ${item.name}">
          </label>
        </div>
        <strong class="line-total">₹${(item.price * item.quantity).toFixed(2)}</strong>
        <button class="remove-btn" data-id="${item.id}">Remove</button>
      </div>
    `).join("");

    // change event updates the quantity when the customer edits the number.
    cartContainer.querySelectorAll(".quantity-input").forEach(input =>
      input.addEventListener("change", function() {
        const newQuantity = Math.max(1, Number.parseInt(this.value, 10) || 1);
        const cartItem = cartItems.find(item => item.id === Number(this.dataset.id));
        if (cartItem) {
          cartItem.quantity = newQuantity;
          renderCart();
        }
      }));
    cartContainer.querySelectorAll(".remove-btn").forEach(button =>
      button.addEventListener("click", () => removeCartItem(button.dataset.id)));
  }

  // Function declaration, expression and arrow function are used in bill calculation.
  const subtotalAmount = cartItems.reduce((sum, item) =>
    sum + calculateTotal(item.price, item.quantity), 0);
  const discountAmount = calculateDiscount(subtotalAmount);
  const taxableAmount = subtotalAmount - discountAmount;
  const gstAmount = calculateGST(taxableAmount);
  const finalAmount = taxableAmount + gstAmount;

  document.getElementById("subtotal").textContent = `₹${subtotalAmount.toFixed(2)}`;
  document.getElementById("discount").textContent = `- ₹${discountAmount.toFixed(2)}`;
  document.getElementById("gst").textContent = `₹${gstAmount.toFixed(2)}`;
  document.getElementById("grandTotal").textContent = `₹${finalAmount.toFixed(2)}`;
}

// Event listeners for buttons and search
document.addEventListener("DOMContentLoaded", function() {
  console.log("DOMContentLoaded: HTML document is ready.");
  console.log(displayCanteenName());
  welcomeCustomer();

  renderFoodMenu();
  renderCart();

  document.getElementById("scopeBtn").addEventListener("click", demonstrateScope);

  document.getElementById("declarationBtn").addEventListener("click", function() {
    const result = calculateTotal(100, 2);
    document.getElementById("functionOutput").textContent =
      `Function Declaration: calculateTotal(100, 2) = ₹${result}\nWith parameters and return value.`;
    console.log("Function declaration result:", result);
  });

  document.getElementById("expressionBtn").addEventListener("click", function() {
    const result = calculateGST(500);
    document.getElementById("functionOutput").textContent =
      `Function Expression: calculateGST(500) = ₹${result.toFixed(2)}\nGST is calculated using a function expression.`;
    console.log("Function expression result:", result);
  });

  document.getElementById("arrowBtn").addEventListener("click", function() {
    const result = calculateDiscount(500);
    document.getElementById("functionOutput").textContent =
      `Arrow Function: calculateDiscount(500) = ₹${result.toFixed(2)}\n10% discount is calculated using an arrow function.`;
    console.log("Arrow function result:", result);
  });

  document.getElementById("anonymousBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").textContent =
      "Anonymous Function: this button uses an unnamed function as an addEventListener callback.";
  });

  document.getElementById("iifeBtn").addEventListener("click", function() {
    (function() {
      console.log("IIFE executed immediately when this function expression was evaluated.");
      document.getElementById("functionOutput").textContent =
        "IIFE: Immediately Invoked Function Expression executed successfully.";
    })();
  });

  // Mouse event demonstrations
  const mouseArea = document.getElementById("mouseArea");
  const mouseOutput = document.getElementById("mouseOutput");
  mouseArea.addEventListener("click", () => mouseOutput.textContent = "click event detected.");
  mouseArea.addEventListener("dblclick", () => mouseOutput.textContent = "dblclick event detected.");
  mouseArea.addEventListener("mouseover", () => mouseOutput.textContent = "mouseover event detected.");
  mouseArea.addEventListener("mouseout", () => mouseOutput.textContent = "mouseout event detected.");
  mouseArea.addEventListener("mousedown", () => mouseOutput.textContent = "mousedown event detected.");
  mouseArea.addEventListener("mouseup", () => mouseOutput.textContent = "mouseup event detected.");
  mouseArea.addEventListener("mousemove", event =>
    mouseOutput.textContent = `mousemove event: X ${event.offsetX}, Y ${event.offsetY}`);

  // Keyboard keydown and keyup events
  document.getElementById("keyInput").addEventListener("keydown", function(event) {
    document.getElementById("keyOutput").textContent = `keydown: ${event.key}`;
  });
  document.getElementById("keyInput").addEventListener("keyup", function(event) {
    document.getElementById("keyOutput").textContent = `keyup: ${event.key} | Input: ${this.value}`;
  });

  // Form input, change, focus, blur and submit events
  const demoName = document.getElementById("demoName");
  demoName.addEventListener("input", function() {
    document.getElementById("formOutput").textContent = `input event: ${this.value}`;
  });
  demoName.addEventListener("focus", function() {
    this.style.backgroundColor = "#eafaff";
    document.getElementById("formOutput").textContent = "focus event: name field selected.";
  });
  demoName.addEventListener("blur", function() {
    this.style.backgroundColor = "white";
    document.getElementById("formOutput").textContent = "blur event: name field lost focus.";
  });
  document.getElementById("demoCategory").addEventListener("change", function() {
    document.getElementById("formOutput").textContent = `change event: ${this.value} selected.`;
  });
  document.getElementById("demoForm").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("formOutput").textContent =
      `submit event: Hello ${demoName.value}, category ${document.getElementById("demoCategory").value}.`;
  });

  // Event handling: DOM event property
  document.getElementById("domPropertyBtn").onclick = function() {
    document.getElementById("triggerOutput").textContent =
      "DOM event property: onclick function executed.";
  };

  // addEventListener and removeEventListener use the same named function
  const listenerButton = document.getElementById("listenerBtn");
  function listenerDemoHandler() {
    document.getElementById("triggerOutput").textContent =
      "addEventListener(): named event handler executed.";
  }
  listenerButton.addEventListener("click", listenerDemoHandler);
  document.getElementById("removeListenerBtn").addEventListener("click", function() {
    listenerButton.removeEventListener("click", listenerDemoHandler);
    document.getElementById("triggerOutput").textContent =
      "removeEventListener(): the listener was removed. Click the addEventListener Demo button to test.";
  });

  // click(): trigger the actual Add to Cart button programmatically
  document.getElementById("realAddBtn").addEventListener("click", function() {
    addItemToCart(1);
    document.getElementById("triggerOutput").textContent = "Sample item added using the normal cart function.";
  });
  document.getElementById("autoAddBtn").addEventListener("click", function() {
    const firstAddButton = document.querySelector('.add-food-btn[data-id="1"]');
    if (firstAddButton) firstAddButton.click();
    document.getElementById("triggerOutput").textContent =
      "click(): JavaScript programmatically clicked the Veg Fried Rice Add to Cart button.";
  });

  // dispatchEvent(): listen for the cartUpdated event
  document.getElementById("cartItems").addEventListener("cartUpdated", function() {
    console.log("dispatchEvent(): Cart updated event received.");
    document.getElementById("triggerOutput").textContent =
      "dispatchEvent(): custom cartUpdated event was dispatched and received.";
  });
  document.getElementById("dispatchBtn").addEventListener("click", function() {
    document.getElementById("cartItems").dispatchEvent(new Event("cartUpdated"));
  });

  // CustomEvent(): application-specific event with detail data
  document.addEventListener("itemAdded", function(event) {
    console.log("Custom event itemAdded:", event.detail);
  });
  document.getElementById("customEventBtn").addEventListener("click", function() {
    const orderEvent = new CustomEvent("orderPlaced", {
      detail: { orderId: Date.now(), status: "Success" }
    });
    document.dispatchEvent(orderEvent);
  });
  document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerOutput").textContent =
      `CustomEvent received: Order ID ${event.detail.orderId}, status ${event.detail.status}.`;
    console.log("Custom order event:", event.detail);
  });

  // Popup boxes
  document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to Campus Canteen!");
    document.getElementById("popupOutput").textContent = "Alert box displayed.";
  });
  document.getElementById("confirmBtn").addEventListener("click", function() {
    const result = confirm("Do you want to place a sample order?");
    document.getElementById("popupOutput").textContent =
      result ? "Confirm box: Order confirmed." : "Confirm box: Order cancelled.";
  });
  document.getElementById("promptBtn").addEventListener("click", function() {
    const customerName = prompt("Enter your name:");
    document.getElementById("popupOutput").textContent = customerName
      ? `Prompt box: Welcome, ${customerName}!`
      : "Prompt cancelled. No name entered.";
  });

  // Search input event
  document.getElementById("foodSearch").addEventListener("input", function() {
    const searchText = this.value.trim().toLowerCase();
    const filteredItems = foodItems.filter(item =>
      item.name.toLowerCase().includes(searchText));
    renderFoodMenu(filteredItems);
  });

  // Cart quantity is updated with the input element's change event.
  document.getElementById("clearCartBtn").addEventListener("click", function() {
    cartItems = [];
    renderCart();
    document.getElementById("orderMessage").textContent = "Cart cleared.";
  });

  document.getElementById("placeOrderBtn").addEventListener("click", placeOrder);

  // Mobile navigation
  document.getElementById("menuToggle").addEventListener("click", function() {
    document.getElementById("mainNav").classList.toggle("open");
  });
  document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  }));
});

// MODULE 5 + MINI APPLICATION: ORDERING AND POPUPS
function placeOrder() {
  if (cartItems.length === 0) {
    alert("Your cart is empty. Please add food items first.");
    return;
  }

  // prompt() collects the customer's name
  const customerName = prompt("Enter your name to place the order:");
  if (customerName === null || customerName.trim() === "") {
    document.getElementById("orderMessage").textContent = "Order not placed: customer name was not entered.";
    return;
  }

  // confirm() asks the customer to confirm the order
  const confirmation = confirm(`Hello ${customerName.trim()}, do you want to confirm your order?`);
  if (!confirmation) {
    document.getElementById("orderMessage").textContent = "Order cancelled.";
    return;
  }

  const subtotalAmount = cartItems.reduce((sum, item) => sum + calculateTotal(item.price, item.quantity), 0);
  const discountAmount = calculateDiscount(subtotalAmount);
  const gstAmount = calculateGST(subtotalAmount - discountAmount);
  const finalAmount = subtotalAmount - discountAmount + gstAmount;

  const orderSummary = cartItems.map(item =>
    `${item.name} x ${item.quantity}`).join(", ");

  document.getElementById("orderMessage").textContent =
    `Thank you ${customerName.trim()}! Your order: ${orderSummary}. Final bill: ₹${finalAmount.toFixed(2)}.`;
  alert(`Order placed successfully!\nThank you, ${customerName.trim()}.\nFinal Bill: ₹${finalAmount.toFixed(2)}`);

  // CustomEvent notifies the application after a successful order.
  document.dispatchEvent(new CustomEvent("orderPlaced", {
    detail: { customerName: customerName.trim(), total: finalAmount, status: "Success" }
  }));

  cartItems = [];
  renderCart();
}

// Window and document events
window.addEventListener("load", function() {
  console.log("load event: Page and dependent resources finished loading.");
});
window.addEventListener("resize", function() {
  console.log(`resize event: Window width is ${window.innerWidth}px.`);
});
window.addEventListener("scroll", function() {
  document.getElementById("backToTop").classList.toggle("show", window.scrollY > 300);
});
document.getElementById("backToTop").addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// IIFE: this initialization function executes immediately when the script is parsed.
(function initializeCanteenApplication() {
  console.log("IIFE: Campus Canteen Application Initialized.");
})();
