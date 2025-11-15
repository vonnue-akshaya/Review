"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterProducts = filterProducts;
function filterProducts(products, searchText) {
    return products.filter(function (product) {
        if (product.name == searchText || product.price == searchText) {
            return product;
        }
    });
}
console.log(filterProducts([
    { name: "Laptop", price: 60000 },
    { name: "Mouse", price: 800 },
    { name: "Monitor", price: 12000 },
], 800));
