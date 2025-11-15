"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.romanToInteger = romanToInteger;
function romanToInteger(roman) {
    var romanInteger = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };
    var splitRoman = roman.split("");
    return splitRoman
        .map(function (roman) {
        if (roman in romanInteger) {
            return romanInteger.C;
        }
    })
        .reduce(function (acc, curr) { return acc + curr; }, 0);
}
console.log(romanToInteger("IIX"));
