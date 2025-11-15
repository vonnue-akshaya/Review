import { romanToInteger } from "./romanToInteger";

function testCases() {
  const testCases = [
    {
      input: "I",
      expected: 1,
    },
    {
      input: "3",
      expected: 0,
    },
    {
      input: "",
      expected: true,
    },
  ];

  testCases.forEach((test, index) => {
    const output = romanToInteger(test.input);
    const pass = JSON.stringify(output) === JSON.stringify(test.expected);
    console.log(`Test #${index + 1}: ${pass ? "Passed " : "Failed "}`);
    if (!pass) {
      console.log("Expected:", test.expected);
      console.log("Got     :", output);
    }
  });
}

testCases();
