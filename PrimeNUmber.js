"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.primeNUmber = primeNUmber;
function primeNUmber(number) {
    if (typeof number === "string" && number !== "") {
        number = Number(number);
    }
    if (number === 0 && number === null) {
        return null;
    }
    var result = [];
    var limit = 4;
    // result.push(2, 3);
    for (var i = 3; i <= limit; i + 2) {
        if (i % 2 !== 0) {
            result.push(i);
        }
        if (number !== result.length) {
            limit++;
        }
    }
    return result[number - 1];
}
console.log(primeNUmber(6));
