import { even } from "./even";

function testCases() {
  const testCases = [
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

  testCases.forEach((test, index) => {
    const output = even(test.input);
    const pass = JSON.stringify(output) === JSON.stringify(test.expected);
    console.log(`Test #${index + 1}: ${pass ? "Passed " : "Failed "}`);
    if (!pass) {
      console.log("Expected:", test.expected);
      console.log("Got     :", output);
    }
  });
}

testCases();
