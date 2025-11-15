import { primeNUmber } from "./PrimeNUmber";

function testCases() {
  const testCases = [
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

  testCases.forEach((test, index) => {
    const output = primeNUmber(test.input as number);
    const pass = JSON.stringify(output) === JSON.stringify(test.expected);
    console.log(`Test #${index + 1}: ${pass ? "Passed " : "Failed "}`);
    if (!pass) {
      console.log("Expected:", test.expected);
      console.log("Got     :", output);
    }
  });
}

testCases();
