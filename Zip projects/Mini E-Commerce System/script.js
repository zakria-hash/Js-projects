const products = [
  { id: 1, name: "Laptop", category: "electronics", price: 120000, stock: 5 },
  { id: 2, name: "Phone", category: "electronics", price: 80000, stock: 10 },
  { id: 3, name: "Shoes", category: "fashion", price: 12000, stock: 20 },
];

const cart = [];
const orders = [];
let nextOrderId = 1;
const TAX_RATE = 10;

// ---------- Product Management ----------
function findProduct(products, id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}

function addProduct(products, id, name, category, price, stock) {
  if (findProduct(products, id) !== null) {
    console.log("Product already exists");
    return;
  }
  if (price <= 0) {
    console.log("Invalid price");
    return;
  }
  if (stock < 0) {
    console.log("Invalid stock");
    return;
  }
  products.push({
    id: id,
    name: name,
    category: category,
    price: price,
    stock: stock,
  });
}

function removeProduct(products, id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      products.splice(i, 1);
      return;
    }
  }
  console.log("Product not found");
}

function updateProduct(products, id, name, category, price, stock) {
  let product = findProduct(products, id);
  if (product === null) {
    console.log("Product not found");
    return;
  }
  if (price <= 0) {
    console.log("Invalid price");
    return;
  }
  if (stock < 0) {
    console.log("Invalid stock");
    return;
  }
  product.name = name;
  product.category = category;
  product.price = price;
  product.stock = stock;
}

// ---------- Product Search ----------
function searchProducts(products, text) {
  let results = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].name.toLowerCase().includes(text.toLowerCase())) {
      results.push(products[i]);
    }
  }
  return results;
}

function filterByCategory(products, category) {
  let results = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].category === category) {
      results.push(products[i]);
    }
  }
  return results;
}

function filterByPrice(products, min, max) {
  let results = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].price >= min && products[i].price <= max) {
      results.push(products[i]);
    }
  }
  return results;
}

// ---------- Cart Management ----------
function findInCart(cart, productId) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].productId === productId) {
      return cart[i];
    }
  }
  return null;
}

function addToCart(cart, products, productId, quantity) {
  if (quantity <= 0) {
    console.log("Invalid quantity");
    return;
  }
  let product = findProduct(products, productId);
  if (product === null) {
    console.log("Product not found");
    return;
  }
  if (product.stock === 0) {
    console.log("Out of stock");
    return;
  }
  let item = findInCart(cart, productId);
  if (item !== null) {
    // product already in cart, so add to its quantity
    if (item.quantity + quantity > product.stock) {
      console.log("Not enough stock");
      return;
    }
    item.quantity = item.quantity + quantity;
  } else {
    if (quantity > product.stock) {
      console.log("Not enough stock");
      return;
    }
    cart.push({ productId: productId, quantity: quantity });
  }
}

function removeFromCart(cart, productId) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].productId === productId) {
      cart.splice(i, 1);
      return;
    }
  }
  console.log("Product is not in the cart");
}

function updateQuantity(cart, products, productId, quantity) {
  if (quantity <= 0) {
    console.log("Invalid quantity");
    return;
  }
  let item = findInCart(cart, productId);
  if (item === null) {
    console.log("Product is not in the cart");
    return;
  }
  let product = findProduct(products, productId);
  if (quantity > product.stock) {
    console.log("Not enough stock");
    return;
  }
  item.quantity = quantity;
}

// ---------- Checkout ----------
function calculateSubtotal(products, cart) {
  let subtotal = 0;
  for (let i = 0; i < cart.length; i++) {
    let product = findProduct(products, cart[i].productId);
    subtotal = subtotal + product.price * cart[i].quantity;
  }
  return subtotal;
}

function calculateDiscount(subtotal, discountPercent) {
  return (subtotal * discountPercent) / 100;
}

function calculateTax(amount) {
  return (amount * TAX_RATE) / 100;
}

function calculateTotal(products, cart, discountPercent) {
  let subtotal = calculateSubtotal(products, cart);
  let discount = calculateDiscount(subtotal, discountPercent);
  let tax = calculateTax(subtotal - discount);
  let total = subtotal - discount + tax;

  return {
    subtotal: subtotal,
    discount: discount,
    tax: tax,
    total: total,
  };
}

// ---------- Orders ----------
function placeOrder(products, cart, orders, discountPercent) {
  if (cart.length === 0) {
    console.log("Cart is empty");
    return null;
  }
  if (discountPercent < 0 || discountPercent > 100) {
    console.log("Invalid discount");
    return null;
  }

  // check stock for every item BEFORE changing anything
  for (let i = 0; i < cart.length; i++) {
    let product = findProduct(products, cart[i].productId);
    if (product === null) {
      console.log("Product not found");
      return null;
    }
    if (cart[i].quantity > product.stock) {
      console.log("Not enough stock for " + product.name);
      return null;
    }
  }

  let totals = calculateTotal(products, cart, discountPercent);

  // copy the items so the order keeps its own record
  let items = [];
  for (let i = 0; i < cart.length; i++) {
    items.push({
      productId: cart[i].productId,
      quantity: cart[i].quantity,
    });
    let product = findProduct(products, cart[i].productId);
    product.stock = product.stock - cart[i].quantity;
  }

  let order = {
    id: nextOrderId,
    items: items,
    subtotal: totals.subtotal,
    discount: totals.discount,
    tax: totals.tax,
    total: totals.total,
    status: "placed",
  };
  nextOrderId = nextOrderId + 1;
  orders.push(order);

  cart.splice(0, cart.length); // empty the cart
  return order;
}

function cancelOrder(products, orders, orderId) {
  let order = null;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].id === orderId) {
      order = orders[i];
    }
  }
  if (order === null) {
    console.log("Order not found");
    return;
  }
  if (order.status === "cancelled") {
    console.log("Order already cancelled");
    return;
  }

  // put the stock back
  for (let i = 0; i < order.items.length; i++) {
    let product = findProduct(products, order.items[i].productId);
    if (product !== null) {
      product.stock = product.stock + order.items[i].quantity;
    }
  }
  order.status = "cancelled";
}

// ---------- Tests ----------
console.log(searchProducts(products, "lap").length); // 1
console.log(filterByCategory(products, "electronics").length); // 2
console.log(filterByPrice(products, 10000, 100000).length); // 2

addToCart(cart, products, 1, 1);
addToCart(cart, products, 3, 2);
addToCart(cart, products, 1, 1); // laptop quantity becomes 2
addToCart(cart, products, 99, 1); // Product not found
addToCart(cart, products, 1, 0); // Invalid quantity
addToCart(cart, products, 1, 10); // Not enough stock
updateQuantity(cart, products, 3, 100); // Not enough stock
removeFromCart(cart, 2); // Product is not in the cart
console.log(cart); // laptop 2, shoes 2

console.log(calculateTotal(products, cart, 10));
// subtotal 264000, discount 26400, tax 23760, total 261360

console.log(placeOrder(products, cart, orders, 150)); // Invalid discount, null
console.log(placeOrder(products, cart, orders, 10)); // order 1, total 261360
console.log(findProduct(products, 1).stock); // 3
console.log(cart.length); // 0
console.log(placeOrder(products, cart, orders, 10)); // Cart is empty, null

cancelOrder(products, orders, 1);
console.log(findProduct(products, 1).stock); // 5
console.log(orders[0].status); // cancelled
cancelOrder(products, orders, 1); // Order already cancelled
cancelOrder(products, orders, 99); // Order not found
