const order = {
  items: [
    { name: "Laptop", price: 120000, quantity: 1 },
    { name: "Mouse", price: 2500, quantity: 2 },
  ],
};

const customer1 = { type: "Premium", years: 4, coupon: "SAVE10" };
const customer2 = { type: "VIP", years: 7, coupon: "SAVE20" };

function calculateOrder(order, customer) {
  // subtotal
  let subtotal = 0;
  for (let i = 0; i < order.items.length; i++) {
    subtotal = subtotal + order.items[i].price * order.items[i].quantity;
  }

  // customer discount
  let customerDiscount = 0;
  if (customer.type == "Premium") {
    customerDiscount = 5;
  } else if (customer.type == "VIP") {
    customerDiscount = 10;
  }

  // loyalty discount
  let loyaltyDiscount = 0;
  if (customer.years >= 6) {
    loyaltyDiscount = 10;
  } else if (customer.years >= 3) {
    loyaltyDiscount = 5;
  } else if (customer.years >= 1) {
    loyaltyDiscount = 2;
  }

  // coupon discount
  let couponDiscount = 0;
  if (customer.coupon == "SAVE10") {
    couponDiscount = 10;
  } else if (customer.coupon == "SAVE20") {
    couponDiscount = 20;
  }

  // total discount (max 30%)
  let totalDiscount = customerDiscount + loyaltyDiscount + couponDiscount;
  if (totalDiscount > 30) {
    totalDiscount = 30;
  }

  // final amount
  let discountAmount = (subtotal * totalDiscount) / 100;
  let finalAmount = subtotal - discountAmount;

  return {
    subtotal: subtotal,
    customerDiscount: customerDiscount,
    couponDiscount: couponDiscount,
    loyaltyDiscount: loyaltyDiscount,
    totalDiscount: totalDiscount,
    discountAmount: discountAmount,
    finalAmount: finalAmount,
  };
}

console.log(calculateOrder(order, customer1));
console.log(calculateOrder(order, customer2));
