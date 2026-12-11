const products = [
  "Laptop",
  "Smartphone",
  "Wireless Headphones",
  "Mechanical Keyboard",
  "Gaming Mouse",
  "Monitor",
  "USB-C Hub",
  "External Hard Drive",
  "Webcam",
  "Microphone",
  "Smartwatch",
  "Bluetooth Speaker",
  "Tablet",
  "E-Reader",
  "Fitness Tracker",
  "Portable Charger",
  "Desk Lamp",
  "Ergonomic Chair",
  "Standing Desk",
  "Router",
  "Graphics Card",
  "CPU",
  "Motherboard",
  "RAM Stick",
  "Power Supply",
  "PC Case",
  "SSD",
  "HDMI Cable",
  "Ethernet Cable",
  "Printer",
  "Scanner",
  "Projector",
  "VR Headset",
  "Game Console",
  "Controller",
  "Action Camera",
  "Drone",
  "Tripod",
  "Ring Light",
  "Flashlight",
  "Backpack",
  "Water Bottle",
  "Coffee Maker",
  "Blender",
  "Toaster",
  "Air Fryer",
  "Microwave",
  "Electric Kettle",
  "Vacuum Cleaner",
  "Hair Dryer",
  "Straightener",
  "Electric Toothbrush",
  "Smart Plug",
];

function Pagination(products, page, itemsPerPage) {
  if (page <= 0) {
    console.log("No previous page");
    return;
  }
  if (itemsPerPage <= 0) {
    console.log("Items per page must be greater than 0");
    return;
  }
  let totalproducts = products.length;
  let totalPages = Math.ceil(totalproducts / itemsPerPage);
  if (page > totalPages) {
    console.log("Page limit exceeded");
    return;
  }
  let start = (page - 1) * itemsPerPage;
  let items = products.slice(start, start + itemsPerPage);

  return {
    items: items,
    totalproducts: totalproducts,
    totalPages: totalPages,
    pageNumber: page,
    itemsPerPage: itemsPerPage,
  };
}
console.log(Pagination(products, -5, 5));
console.log(Pagination(products, 7, 15));
console.log(Pagination(products, 1, 0));
console.log(Pagination(products, 0, 5));
console.log(Pagination(products, 2, 10));
