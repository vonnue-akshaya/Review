export function filterProducts(
  products: { name: string; price: number }[],
  searchText: string
) {
  return products.filter((product) => {
    if (product.name == searchText) {
      return product;
    }
    return null;
  });
}
