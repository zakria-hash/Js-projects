const inventory = [
  { id: 1, name: "Laptop", stock: 10, price: 120000 },
  { id: 2, name: "Mouse", stock: 25, price: 2500 },
  { id: 3, name: "Keyboard", stock: 5, price: 4500 },
];
function findProduct(inventory, id) {
  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].id == id) {
      return inventory[i];
    }
  }
  return null;
}
function addProduct(inventory, id, name, stock, price) {
  let existing = findProduct(inventory, id);
  if (existing !== null) {
    console.log("Product already exists");
    return;
  }
  inventory.push({ id: id, name: name, stock: stock, price: price });
}
function removeProduct(inventory, id) {
  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].id === id) {
      inventory.splice(i, 1);
      return;
    }
  }
  console.log("Product not found");
}

function updateStock(inventory, id, newStock) {
  if (newStock < 0) {
    console.log("Stock cannot be negative");
    return;
  }
  for (let i = 0; i < inventory.length; i++) {
    let product = inventory[i];
    if (product.id === id) {
      product.stock = newStock;
      return;
    }
  }
  console.log("Product not found");
}

function calculateInventoryValue(inventory) {
  let total = 0;
  for (let i = 0; i < inventory.length; i++) {
    let product = inventory[i];
    total += product.stock * product.price;
  }
  return total;
}
function lowStockProducts(inventory, limit) {
  let lowStock = [];
  for (let i = 0; i < inventory.length; i++) {
    let product = inventory[i];
    if (product.stock < limit) {
      lowStock.push(product);
    }
  }
  return lowStock;
}

// 1. findProduct
console.log(findProduct(inventory, 2)); // Mouse object
console.log(findProduct(inventory, 99)); // null

// 2. addProduct
addProduct(inventory, 1, "Tablet", 3, 50000); // Product already exists
addProduct(inventory, 4, "Tablet", 3, 50000); // adds silently
console.log(inventory); // 4 products, Tablet last

// 3. removeProduct
removeProduct(inventory, 3); // removes Keyboard, silent
removeProduct(inventory, 99); // Product not found
console.log(inventory); // Keyboard gone, 3 products

// 4. updateStock
updateStock(inventory, 2, 40); // silent
updateStock(inventory, 2, -5); // Stock cannot be negative
updateStock(inventory, 99, 10); // Product not found
console.log(inventory); // Mouse stock is 40

// 5. calculateInventoryValue
console.log(calculateInventoryValue(inventory));

console.log(lowStockProducts(inventory, 5));
