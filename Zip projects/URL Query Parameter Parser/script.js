const url =
  "https://example.com/products?category=laptop&minPrice=50000&maxPrice=200000&sort=price";

function parseQuery(url) {
  let query = url.split("?");
  let parts = query[1].split("&");
  let arrey = {};
  for (let i = 0; i < parts.length; i++) {
    let pair = parts[i].split("=");
    arrey[pair[0]] = pair[1];
  }
  return arrey;
}
console.log(parseQuery(url));
