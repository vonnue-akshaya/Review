"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var wordPattern_1 = require("./wordPattern");
function testCases() {
    var testCases = [
        {
            input1: "aabb",
            input2: "cat cat dog dog",
            expected: true,
        },
        {
            input1: "aaba",
            input2: "cat cat dog cat",
            expected: true,
        },
        {
            input1: "aab",
            input2: "cat cat dog dog",
            expected: true,
        },
        {
            input1: "aabb",
            input2: "cat cat dog ",
            expected: true,
        },
        {
            input1: "",
            input2: "cat cat dog dog",
            expected: true,
        },
        {
            input1: "aabb",
            input2: "",
            expected: true,
        },
        {
            input1: "",
            input2: "",
            expected: true,
        },
    ];
    testCases.forEach(function (test, index) {
        var output = (0, wordPattern_1.wordPattern)(test.input1, test.input2);
        var pass = JSON.stringify(output) === JSON.stringify(test.expected);
        console.log("Test #".concat(index + 1, ": ").concat(pass ? "Passed " : "Failed "));
        if (!pass) {
            console.log("Expected:", test.expected);
            console.log("Got     :", output);
        }
    });
}
testCases();
