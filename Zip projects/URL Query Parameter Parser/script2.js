const url =
  "https://example.com/products?category=laptop&minPrice=50000&maxPrice=200000&sort=price";

function parseQuery(url) {
  let query = url.split("?");
  let parts = query[1].split("&");
  let params = new URLSearchParams(query[1]);

  console.log(params.get("category"));
}
parseQuery(url);
