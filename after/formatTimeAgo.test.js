"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var formatTimeAgo_1 = require("./formatTimeAgo");
function testCases() {
    var testCases = [
        {
            input: "2025-01-02",
            expected: "10 Month ago",
        },
        {
            input: "2025-11-02",
            expected: "11 days ago",
        },
        {
            input: "",
            expected: null,
        },
        {
            input: 0,
            expected: null,
        },
    ];
    testCases.forEach(function (test, index) {
        var output = (0, formatTimeAgo_1.formatTimeAgo)(test.input);
        var pass = JSON.stringify(output) === JSON.stringify(test.expected);
        console.log("Test #".concat(index + 1, ": ").concat(pass ? "Passed " : "Failed "));
        if (!pass) {
            console.log("Expected:", test.expected);
            console.log("Got     :", output);
        }
    });
}
testCases();
