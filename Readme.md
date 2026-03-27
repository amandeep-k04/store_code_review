Improvement: Avoid Repetitive Code
Problem:

The same logic is repeated for each product.

Why it matters:
Hard to maintain
Not scalable

Improvement Code:

const products = {
  milk: 3.50,
  bread: 2.25,
  eggs: 4.10,
  rice: 6.00,
  apples: 2.80,
  chicken: 9.50
};

function calculateTotal() {
  startTimer();

  let total = 0;
  let sumQty = 0;

  for (let item in products) {
    let qty = readQty(item);
    total += qty * products[item];
    sumQty += qty;
  }

  setTotal(total);

  if (sumQty === 0) {
    document.getElementById("receipt").textContent = "Cart is empty.";
  } else {
    document.getElementById("receipt").textContent =
      "Total calculated. Click Print Receipt.";
  }
}