const cart = [
  { name: "Laptop", price: 120000, quantity: 1 },
  { name: "Mouse", price: 2500, quantity: 2 },
  { name: "Keyboard", price: 4500, quantity: 1 },
  { name: "Headphones", price: 8000, quantity: 1 },
];
const caluculatesubtotal = () => {
  let subtotal = 0;
  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];

    subtotal += item.price * item.quantity;
  }
  console.log(` The subtotal is ${subtotal}`);
  return subtotal;
};
let mysubtotal = caluculatesubtotal();
const caluculatediscount = (mysubtotal) => {
  let discount = 0;
  if (mysubtotal >= 100000) {
    discount = mysubtotal * 0.15;
  } else if (mysubtotal >= 50000) {
    discount = mysubtotal * 0.1;
  } else if (mysubtotal >= 20000) {
    discount = mysubtotal * 0.05;
  } else {
    discount = 0;
  }
  console.log(` The discount is ${discount}`);
  return discount;
};
let mydiscount = caluculatediscount(mysubtotal);
const calculatetax = (mysubtotal) => {
  let tax = mysubtotal * 0.05;
  console.log(` The tax is ${tax}`);
  return tax;
};
let myTax = calculatetax(mysubtotal);
const calculatetotal = (mysubtotal, mydiscount, myTax) => {
  let finalAmount = mysubtotal - mydiscount + myTax;
  console.log(`The final amount is ${finalAmount}`);
  return finalAmount;
};
let myfinalamount = calculatetotal(mysubtotal, mydiscount, myTax);

const addProduct = (name, price, quantity) => {
  cart.push({ name: name, price: price, quantity: quantity });
  console.log(`Added ${quantity} ${name}(s) to the cart!`);
};

addProduct("Smartwatch", 15000, 1);

const removeProduct = (productName) => {
  let index = cart.findIndex((item) => item.name === productName);

  if (index !== -1) {
    cart.splice(index, 1);
    console.log(`Removed ${productName} from the cart.`);
  } else {
    console.log(`Item not found in cart.`);
  }
};

// How you test it:
removeProduct("Mouse");

const increaseQuantity = (productName) => {
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === productName) {
      cart[i].quantity += 1;
      console.log(`Increased ${productName} quantity to ${cart[i].quantity}`);
      found = true;
      break;
    }
  }

  if (!found) {
    console.log(`Item not found in cart.`);
  }
};

// How you test it:
increaseQuantity("Mouse");

const decreaseQuantity = (productName) => {
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === productName) {
      found = true;

      if (cart[i].quantity > 1) {
        cart[i].quantity -= 1;
        console.log(`Decreased ${productName} quantity to ${cart[i].quantity}`);
      } else {
        console.log(
          `⚠️ Challenge met: Cannot decrease ${productName} below 1!`,
        );
      }

      break;
    }
  }

  if (!found) {
    console.log(`Item not found in cart.`);
  }
};

// How you test it:
decreaseQuantity("Mouse");
decreaseQuantity("Mouse");
