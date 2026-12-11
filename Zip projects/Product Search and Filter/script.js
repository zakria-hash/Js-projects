const products = [
  { name: "iPhone 15", category: "Mobile", price: 250000 },
  { name: "Samsung S24", category: "Mobile", price: 220000 },
  { name: "Dell XPS", category: "Laptop", price: 300000 },
  { name: "HP Pavilion", category: "Laptop", price: 180000 },
  { name: "iPad Air", category: "Tablet", price: 150000 },
];

function searchProducts(keyword, category, minPrice, maxPrice) {
  let results = [];

  for (let i = 0; i < products.length; i++) {
    let product = products[i];

    if (keyword) {
      let name = product.name.toLowerCase();
      let word = keyword.toLowerCase();

      if (name.includes(word) === false) {
        continue;
      }
    }

    if (category) {
      let productCategory = product.category.toLowerCase();
      let wantedCategory = category.toLowerCase();

      if (productCategory.includes(wantedCategory) === false) {
        continue;
      }
    }

    if (minPrice) {
      if (product.price < minPrice) {
        continue;
      }
    }

    if (maxPrice) {
      if (product.price > maxPrice) {
        continue;
      }
    }

    results.push(product);
  }

  return results;
}
