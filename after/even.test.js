"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var even_1 = require("./even");
function testCases() {
    var testCases = [
        {
            input: "5",
            expected: false,
        },
        {
            input: 5,
            expected: false,
        },
        {
            input: "4",
            expected: true,
        },
        {
            input: 4,
            expected: true,
        },
        {
            input: 0,
            expected: true,
        },
        {
            input: "",
            expected: true,
        },
    ];
    testCases.forEach(function (test, index) {
        var output = (0, even_1.even)(test.input);
        var pass = JSON.stringify(output) === JSON.stringify(test.expected);
        console.log("Test #".concat(index + 1, ": ").concat(pass ? "Passed " : "Failed "));
        if (!pass) {
            console.log("Expected:", test.expected);
            console.log("Got     :", output);
        }
    });
}
testCases();
