// Variable to store inactivity timer
let timer;

// Fixed prices for each product
const PRICE_MILK = 3.50;
const PRICE_BREAD = 2.25;
const PRICE_EGGS = 4.10;
const PRICE_RICE = 6.00;
const PRICE_APPLES = 2.80;
const PRICE_CHICKEN = 9.50;

// Function to start/reset inactivity timer
function startTimer() {
  // Clear previous timer
  clearTimeout(timer);

  // Set new timer for 15 seconds
  timer = setTimeout(function () {
    // Reset cart after inactivity
    resetCart("Cart reset due to inactivity.");
  }, 15000);
}

// Function to safely read quantity from input
function readQty(id) {
  let v = Number(document.getElementById(id).value);

  // If input is empty, set to 0
  if (!document.getElementById(id).value) v = 0;

  // Prevent invalid or negative numbers
  if (isNaN(v) || v < 0) v = 0;

  // Update field with corrected value
  document.getElementById(id).value = v;

  return v;
}

// Function to display total amount
function setTotal(amount) {
  document.getElementById("total").textContent =
    "$" + amount.toFixed(2);
}

// Function to calculate total cost
// Store all products and prices in one object (clean and scalable)
const products = {
  milk: 3.50,
  bread: 2.25,
  eggs: 4.10,
  rice: 6.00,
  apples: 2.80,
  chicken: 9.50
};

// Improved calculate function using loop instead of repetition
function calculateTotal() {
  startTimer();

  let total = 0;
  let sumQty = 0;

  // Loop through each product
  for (let item in products) {
    let qty = readQty(item); // get quantity
    total += qty * products[item]; // calculate total
    sumQty += qty; // count total items
  }

  // Update total display
  setTotal(total);

  // Display message
  if (sumQty === 0) {
    document.getElementById("receipt").textContent = "Cart is empty.";
  } else {
    document.getElementById("receipt").textContent =
      "Total calculated. Click Print Receipt.";
  }
}