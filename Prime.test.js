"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PrimeNUmber_1 = require("./PrimeNUmber");
function testCases() {
    var testCases = [
        {
            input: "3",
            expected: 5,
        },
        {
            input: 3,
            expected: 5,
        },
        {
            input: 0,
            expected: null,
        },
    ];
    testCases.forEach(function (test, index) {
        var output = (0, PrimeNUmber_1.primeNUmber)(test.input);
        var pass = JSON.stringify(output) === JSON.stringify(test.expected);
        console.log("Test #".concat(index + 1, ": ").concat(pass ? "Passed " : "Failed "));
        if (!pass) {
            console.log("Expected:", test.expected);
            console.log("Got     :", output);
        }
    });
}
testCases();
