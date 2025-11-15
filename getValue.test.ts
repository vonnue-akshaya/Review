import { primeNUmber } from "./PrimeNUmber";

function testCases() {
  const testCases = [
    {
      input1: { a: { b: { c: 42 } } },
      input2: "a.b.c",
      expected: 42,
    },
    {
      input1: { a: { b: { c: 42 } } },
      input2: "a.x.c",
      expected: undefined,
    },
  ];

  testCases.forEach((test, index) => {
    const output = primeNUmber(test.input1, test.input2);
    const pass = JSON.stringify(output) === JSON.stringify(test.expected);
    console.log(`Test #${index + 1}: ${pass ? "Passed " : "Failed "}`);
    if (!pass) {
      console.log("Expected:", test.expected);
      console.log("Got     :", output);
    }
  });
}

testCases();
